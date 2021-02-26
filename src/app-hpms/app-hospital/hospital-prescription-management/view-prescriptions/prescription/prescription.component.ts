import { Component, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { DoctorsPrescription } from './model/doctor-prescription';
import { DoctorsPrescriptionDetail } from './model/doctors-prescription-detail';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { PrescriptionService } from '../services/prescription.service';
import { forkJoin } from 'rxjs';
import { DrugFrequency } from 'app-hpms/app-admin/prescription-management/model/drug-frequency.model';
import { PatientRegistration } from 'app-hpms/app-hospital/patient-management/patient-registration/model/patient-registration.model';
import { DoctorRegistration } from 'app-hpms/app-admin/admin/user-registration/DoctorRegistration';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PrescriptionConstants } from '../constants/prescription-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { PdfHelperService } from 'app-hpms/app-hospital/htmlt-pdf/pdf-helper.service';
import { Extension } from '@shared/extensions/extension';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { PrescriptionTemplate } from '../../../../app-templates/components/view-prescription-template/prescription-template/model/prescription-template';
import { SelectModel } from 'app-hpms/commons/model/select.model';

@Component({
  selector: 'hpms-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.scss'],
  providers: [PrescriptionService]
})
export class PrescriptionComponent implements OnInit {
  formGroup: FormGroup;
  editPrescription: DoctorsPrescription = <DoctorsPrescription>{};
  selectedPatientValue: number;
  selectedDoctorValue: string;
  selectedDrugValue: string;
  allDrugs: any[] = [];
  drugsDefaultSelectedItems: number[] = [];
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  allPatients: SelectModel[] = [];
  allDoctors: DoctorRegistration[] = [];
  allFrequency: DrugFrequency[] = [];
  doctorsPresDetails: DoctorsPrescriptionDetail[];
  nextVisit: string = '';
  isDetailsLoaded = false;
  drug: Drugs = <Drugs>{};
  frequency: DrugFrequency = <DrugFrequency>{};
  private _modalId;
  @Input() set dataSource(value: DoctorsPrescription) {
    this.editPrescription = value;
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
    this.selectedPatientValue = this.editPrescription?.patientId;
  }
  @Input() set templateDataSource(value: PrescriptionTemplate) {
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
    this.createPrescriptionFromTemplate(value.prescTempId);
  }
  constructor(
    private formBuilder: FormBuilder,
    private formBuilderService: HpmsFormBuilderService,
    private prescriptionService: PrescriptionService,
    private snackBarService: SnackBarService,
    private pdfHelperService: PdfHelperService
  ) {}
  onPrint() {
    this.pdfHelperService.openPrescription(this.editPrescription.prescId).subscribe();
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
    this.isDetailsLoaded = false;
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    forkJoin([this.prescriptionService.getAllDoctors(), this.prescriptionService.loadAllPatients()]).subscribe(responses => {
      this.allDoctors = responses[0];
      this.allPatients = Extension.isValidObject(responses[1]) ? responses[1] : undefined;
      const isEdit = this.editPrescription && this.editPrescription.prescId > 0;
      this.isDetailsLoaded = !isEdit;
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
    const nextVisit = this.editPrescription.nextVisit ? new Date(this.editPrescription.nextVisit) : new Date();
    this.selectedPatientValue = this.editPrescription.patientId ? this.editPrescription.patientId : -1;
    this.selectedDoctorValue = this.editPrescription.doctorName ? this.editPrescription.doctorName.toString() : '';
    this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
    this.formGroup.controls['doctorName'].setValue(this.selectedDoctorValue);
    this.formGroup.controls['nextVisit'].setValue(nextVisit);
    this.formGroup.controls['consultingFee'].setValue(this.editPrescription.consultingFee ? this.editPrescription.consultingFee : '');
    this.formGroup.controls['generalInstruction'].setValue(
      this.editPrescription.generalInstruction ? this.editPrescription.generalInstruction : ''
    );
    this.formGroup.controls['pr'].setValue(this.editPrescription.pr ? this.editPrescription.pr : '');
    this.formGroup.controls['temprature'].setValue(this.editPrescription.temprature ? this.editPrescription.temprature : '');
    this.formGroup.controls['bp'].setValue(this.editPrescription.bp ? this.editPrescription.bp : '');
    this.formGroup.controls['spo2'].setValue(this.editPrescription.spo2 ? this.editPrescription.spo2 : '');
    for (let index = 0; index < this.doctorsPresDetails.length; index++) {
      if (index > 0) {
        this.addNewRow();
      }

      if (this.doctorsPresDetails[index].drugId) {
        this.doctorsPrescriptionDetails.controls[index]['controls'].drugId.setValue(this.doctorsPresDetails[index].drugId.toString());
        this.drugsDefaultSelectedItems.push(this.doctorsPresDetails[index].drugId);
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
  }
  /////// This is new /////////////////
  getSelectedDrug(index) {
    if (this.drugsDefaultSelectedItems && this.drugsDefaultSelectedItems.length > 0) {
      return this.drugsDefaultSelectedItems[index];
    }
    return -1;
  }
  addDrug() {
    this.addNewRow();
    this.drugsDefaultSelectedItems.push(0);
  }

  deleteDrug(index) {
    this.doctorsPrescriptionDetails.removeAt(index);
    if (this.drugsDefaultSelectedItems && this.drugsDefaultSelectedItems.length > 0) {
      this.drugsDefaultSelectedItems.splice(index, 1);
    }
  }
  ///////// This is new ////////
  get doctorsPrescriptionDetails() {
    return this.formGroup.get('doctorsPrescriptionDetails') as FormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  get modalId() {
    return this._modalId;
  }
  onModalClose() {
    this._modalId = '';
  }
  OnSelectedItemChange(event: { id: number; text: string }, rowIndex: number) {
    const newDrugId = event.id || 0;
    if (this.doctorsPrescriptionDetails.controls[rowIndex]['controls'].drugId) {
      const drugId = this.doctorsPrescriptionDetails.controls[rowIndex]['controls'].drugId.value;
      if (newDrugId === drugId) {
        this.snackBarService.infoNotification('Medicine', PrescriptionConstants.message.error.alreadyAdded);
        return;
      }
    }
    this.doctorsPrescriptionDetails.controls[rowIndex]['controls'].drugId.setValue(newDrugId);
  }
  OnSelectedPatientChange($event: SelectModel) {
    if ($event) {
      this.selectedPatientValue = $event.value;
      this.formGroup.controls['patientId'].setValue(this.selectedPatientValue);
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
    this.prescriptionService.save(prescription).subscribe();
  }
  private setPatientInfo(prescription: DoctorsPrescription) {
    const patientDetail = this.allPatients.filter(x => x.value.toString() === prescription.patientId.toString());
    prescription.patientPhone = '';
    prescription.patientId = prescription.patientId;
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
      return false;
    }
    return true;
  }
  private setSelectedItem(event, key) {
    this.formGroup.controls[key].setValue(event);
  }
  private addNewRow() {
    this.doctorsPrescriptionDetails.push(
      this.formBuilder.group({
        drugId: ['', [Validators.required]],
        medicineCount: ['', [Validators.required]],
        frequency: ['', [Validators.required]],
        instructions: ['']
      })
    );
  }
  openNewDrugDialog() {
    this._modalId = '';
    this.openModal('drugModel');
  }
  openNewDrugFrequency() {
    this._modalId = '';
    this.openModal('frequencyModal');
  }

  get hasData() {
    return this.allDrugs && this.allDrugs.length > 0 && this.allFrequency && this.allFrequency.length > 0;
  }
  get allowSave() {
    const allRows =
      this.doctorsPrescriptionDetails && this.doctorsPrescriptionDetails.controls && this.doctorsPrescriptionDetails.length > 0;
    let isValidItem = true;
    if (allRows) {
      for (let index = 0; index < this.doctorsPrescriptionDetails.controls.length; index++) {
        if (!this.doctorsPrescriptionDetails.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && allRows && isValidItem ? undefined : 'disabled';
  }
  private openModal(modalId: string) {
    setTimeout(() => {
      this._modalId = modalId;
    }, 300);
  }
}
