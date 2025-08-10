import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, UntypedFormArray, Validators, AbstractControl } from '@angular/forms';
import { DoctorsPrescription } from './model/doctor-prescription';
import { DoctorsPrescriptionDetail } from './model/doctors-prescription-detail';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { PrescriptionService } from '../services/prescription.service';
import { forkJoin } from 'rxjs';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PrescriptionConstants } from '../constants/prescription-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Extension } from '@shared/extensions/extension';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { PrescriptionPrintHelperService } from '../services/prescription-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PrescriptionTemplate } from '../../view-prescription-template/prescription-template/model/prescription-template';
import { ActivatedRoute } from '@angular/router';
import { PatientAppointmentDetailService } from 'app-hpms/app-in-patient-management/patient-management/patient-appointment-detail.service';
import { DrugFrequency } from 'app-hpms/app-billing/model/drug-frequency.model';
import { MedicineMaster } from 'app-hpms/app-purchase-order/medicine-list/model/medicine-master.model';

@Component({
  selector: 'hpms-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.scss'],
  providers: [PrescriptionService]
})
export class PrescriptionComponent implements OnInit {
  @Input() fromBooking: Boolean = false;
  @Input() set patientId(value: number) {
    this.selectedPatientValue = this.editPrescription['patientId'] = value;
  }
  @Input() set doctorName(value: string) {
    this.editPrescription['doctorName'] = value;
  }

  @Input() set dataSource(value: DoctorsPrescription) {
    if (!this.editPrescription) {
      this.editPrescription = value;
    }
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
  }
  @Input() set templateDataSource(value: PrescriptionTemplate) {
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
    this.createPrescriptionFromTemplate(value.prescTempId);
  }
  formGroup: UntypedFormGroup;
  editPrescription: DoctorsPrescription = <DoctorsPrescription>{};
  selectedPatientValue: number;
  selectedDoctorValue: string;
  allDrugs: MedicineMaster[] = [];
  optionKeys: AppSelectOptionKeys = { textField: 'medicinename', valueField: 'mid' };
  allPatients: PatientDropdown[] = [];
  allDoctors: DoctorsMaster[] = [];
  allFrequency: DrugFrequency[] = [];
  doctorsPresDetails: DoctorsPrescriptionDetail[];
  nextVisit: string = '';
  isDetailsLoaded = false;
  drug: Drugs = <Drugs>{};
  frequency: DrugFrequency = <DrugFrequency>{};
  selectedFrequency: string;
  quantity: number = 0;
  instructions: string;
  private selectedDrug: MedicineMaster;
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: UntypedFormBuilder,
    private doctorManagementService: DoctorManagementService,
    private formBuilderService: HpmsFormBuilderService,
    private prescriptionService: PrescriptionService,
    private snackBarService: SnackBarService,
    private prescriptionPrintHelperService: PrescriptionPrintHelperService,
    private activatedRoute: ActivatedRoute,
    private patientAppointmentDetailService: PatientAppointmentDetailService
  ) {}
  onPrint() {
    if (this.editPrescription.prescId && this.editPrescription.prescId > 0) {
      if (!this.editPrescription?.patientId) {
        this.editPrescription.patientId = 0;
      }
      this.editPrescription.doctorsPrescriptionDetails = this.doctorsPresDetails;
      this.prescriptionPrintHelperService.print(this.editPrescription, PrintAction.open);
    }
  }

  private createPrescriptionFromTemplate(templateId: number) {
    // Set From Array with edit details
    this.prescriptionService.loadPrescriptionByTemplateId(templateId).subscribe(res => {
      this.doctorsPresDetails = res.doctorsPrescriptionDetails;
      this.editDetails();
      this.isDetailsLoaded = true;
    });
  }
  ngOnInit() {
    // const bookingId = parseInt(this.activatedRoute.snapshot.paramMap.get('bookingId'));
    if (!this.fromBooking) {
      this.selectedPatientValue = this.patientAppointmentDetailService.patientAppointmentData?.patientid;
      this.editPrescription = this.patientAppointmentDetailService.doctorsPrescription;
      this.editPrescription['doctorName'] = this.patientAppointmentDetailService?.patientAppointmentData.doctortoconsult;
    }
    this.isDetailsLoaded = false;
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    forkJoin([
      this.doctorManagementService.getAll(),
      this.prescriptionService.loadAllPatients(),
      this.prescriptionService.loadMedicines(),
      this.prescriptionService.getAllDrugFrequency()
    ]).subscribe(responses => {
      this.allDoctors = responses[0];
      this.allPatients = Extension.isValidObject(responses[1]) ? responses[1] : undefined;
      this.allDrugs = responses[2];
      this.allFrequency = Extension.isValidObject(responses[3]) ? responses[3] : [];
      const isEdit = this.editPrescription && this.editPrescription.prescId > 0;
      this.isDetailsLoaded = !isEdit;
      this.setSelectedItemsOnLoad();
      if (isEdit) {
        this.editPrescriptionForm();
      }
    });
  }
  editPrescriptionForm() {
    // Set From Array with edit details
    this.prescriptionService.loadPrescriptionDetailsById(this.editPrescription.prescId).subscribe(res => {
      this.doctorsPresDetails = res;
      this.editDetails();
      this.isDetailsLoaded = true;
    });
  }
  editDetails() {
    this.selectedPatientValue = this.editPrescription?.patientId;
    this.selectedDoctorValue = this.editPrescription?.doctorName;
    this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    this.formGroup.controls['patientPhone'].setValue(this.editPrescription?.patientPhone);
    this.formGroup.controls['doctorName'].setValue(this.selectedDoctorValue);
    for (let index = 0; index < this.doctorsPresDetails.length; index++) {
      this.addNewRow();
      if (this.doctorsPresDetails[index].drugId) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].drugId.setValue(this.doctorsPresDetails[index].drugId.toString());
      }
      if (this.doctorsPresDetails[index].medicineCount) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].medicineCount.setValue(this.doctorsPresDetails[index].medicineCount);
      }
      if (this.doctorsPresDetails[index].frequency) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].frequency.setValue(this.doctorsPresDetails[index].frequency);
      }
      if (this.doctorsPresDetails[index].instructions) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].instructions.setValue(this.doctorsPresDetails[index].instructions);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getPrescriptionForm();
    if (this.selectedPatientValue) {
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    }
  }
  /////// This is new /////////////////
  addDrug() {
    if (!this.allowNewDrug) {
      return;
    }
    if (!this.selectedDrug || this.selectedDrug?.mid <= 0) {
      return;
    }
    if (!this.selectedFrequency || this.selectedFrequency.toLowerCase() === 'none') {
      this.snackBarService.infoNotification('Prescription', PrescriptionConstants.message.error.inValidFrequency);
      return;
    }
    if (this.quantity <= 0) {
      this.snackBarService.infoNotification('Prescription', PrescriptionConstants.message.error.inValidQuantity);
      return;
    }
    this.addNewRow();
    this.resetEntryAfterAdd();
  }

  OnSelectedItemMedicineChange($event) {
    this.selectedDrug = $event;
  }
  deleteDrug(index) {
    this.doctorsPrescriptionDetails.removeAt(index);
  }
  getMedicineNameById(control: AbstractControl) {
    if (this.allDrugs && this.allDrugs.length > 0) {
      const id = control?.value['drugId'] ? parseInt(control?.value['drugId']) : 0;
      const medicine = this.allDrugs.find(x => x.mid === id);
      return medicine ? medicine.medicinename : '';
    }
    return '';
  }
  ///////// This is new ////////
  get doctorsPrescriptionDetails() {
    return this.formGroup.get('doctorsPrescriptionDetails') as UntypedFormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.selectedPatientValue = $event.value;
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
      this.formGroup.controls['patientPhone'].setValue($event?.contact);
    }
  }
  onSubmit(prescription: DoctorsPrescription) {
    if (this.editPrescription && this.editPrescription.prescId > 0) {
      prescription.prescId = this.editPrescription.prescId;
    }
    if (!this.formGroup.valid || !this.validateDropDown()) {
      return;
    }
    this.setPatientInfo(prescription);
    this.prescriptionService.save(prescription).subscribe(() => this.closeEdit.emit(true));
  }
  get displayRowList(): boolean {
    return this.doctorsPrescriptionDetails?.controls?.length > 0;
  }
  private setPatientInfo(prescription: DoctorsPrescription) {
    prescription.patientId = this.editPrescription?.patientId;
    prescription['doctorName'] = this.editPrescription?.doctorName;
    prescription['bookingid'] = this.editPrescription?.bookingid;
    prescription['pr'] = this.editPrescription?.pr;
    prescription['bp'] = this.editPrescription?.bp;
    prescription['temprature'] = this.editPrescription?.temprature;
    prescription['spo2'] = this.editPrescription?.spo2;
    prescription['consultingFee'] = this.editPrescription?.consultingFee;
    prescription['generalInstruction'] = this.editPrescription?.generalInstruction;
    prescription.createdDate = new Date();
  }
  private validateDropDown(): boolean {
    if (this.formGroup.controls['patientId'].value === '-1') {
      this.formGroup.controls['patientId'].setErrors({ incorrect: true });
      return false;
    }
    let hasDocName = isNaN(this.formGroup.controls['doctorName'].value);
    if (!hasDocName) {
      this.formGroup.controls['doctorName'].setErrors({ incorrect: true });
      this.snackBarService.errorNotification('Prescription', PrescriptionConstants.message.error.selectDoctor);
      return false;
    }
    return true;
  }
  private get allowNewDrug(): boolean {
    const newDrugId = this.selectedDrug?.mid || 0;
    for (let index = 0; index < this.doctorsPrescriptionDetails.controls.length; index++) {
      const control = this.doctorsPrescriptionDetails.controls[index]['controls'].drugId;
      if (newDrugId === parseInt(control?.value)) {
        this.snackBarService.infoNotification('Prescription', PrescriptionConstants.message.error.alreadyAdded);
        return false;
      }
    }
    return true;
  }
  private addNewRow() {
    this.doctorsPrescriptionDetails.push(
      this.formBuilder.group({
        drugId: [this.selectedDrug?.mid, [Validators.required]],
        medicineCount: [this.quantity, [Validators.required, Validators.min(1)]],
        frequency: [this.selectedFrequency, [Validators.required]],
        instructions: [this.instructions]
      })
    );
  }

  get hasData() {
    return this.allDrugs && this.allDrugs.length > 0 && this.allFrequency && this.allFrequency.length > 0;
  }
  get allowSave() {
    let isValidItem = true;
    if (this.displayRowList) {
      for (let index = 0; index < this.doctorsPrescriptionDetails.controls.length; index++) {
        if (!this.doctorsPrescriptionDetails.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && this.displayRowList && isValidItem ? undefined : 'disabled';
  }
  private resetEntryAfterAdd() {
    this.quantity = 0;
    this.instructions = '';
    this.selectedFrequency = undefined;
  }
  private setSelectedItemsOnLoad() {
    if (this.editPrescription?.patientId) {
      this.selectedPatientValue = this.editPrescription?.patientId;
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    }
    if (this.editPrescription?.doctorName) {
      this.selectedDoctorValue = this.editPrescription?.doctorName;
      this.formGroup.controls['doctorName'].setValue(this.selectedDoctorValue);
    }
  }
}
