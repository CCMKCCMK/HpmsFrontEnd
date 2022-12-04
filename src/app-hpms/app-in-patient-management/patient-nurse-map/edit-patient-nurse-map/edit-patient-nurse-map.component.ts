import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { UserRegistration } from 'app-hpms/app-admin/admin/user-registration/user-registration';
import { WorkShift } from 'app-hpms/app-in-patient-management/constants/work-shift.enum';
import { DoctorsPrescription } from 'app-hpms/app-in-patient-management/hospital-prescription-management/view-prescriptions/prescription/model/doctor-prescription';
import { DoctorsPrescriptionDetail } from 'app-hpms/app-in-patient-management/hospital-prescription-management/view-prescriptions/prescription/model/doctors-prescription-detail';
import { PrescriptionService } from 'app-hpms/app-in-patient-management/hospital-prescription-management/view-prescriptions/services/prescription.service';
import { InPatientMedicineSchedule } from 'app-hpms/app-in-patient-management/model/in-patient-medicine-schedule.model';
import { InPatientNurseMap } from 'app-hpms/app-in-patient-management/model/in-patient-nurse-map.model';
import { QueryFilterAttribute, RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { Observable, of } from 'rxjs';
import { InPatientMedicineScheduleService } from '../services/patient-medicine-schedule.service';
import { PatientNurseMapService } from '../services/patient-nurse-map.service';

@Component({
  selector: 'hpms-edit-patient-nurse-map',
  templateUrl: './edit-patient-nurse-map.component.html',
  styleUrls: ['./edit-patient-nurse-map.component.scss'],
  providers: [PatientNurseMapService, InPatientMedicineScheduleService, PrescriptionService]
})
export class EditPatientNurseMapComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: InPatientNurseMap = <InPatientNurseMap>{};
  @Input() set dataSource(value: InPatientNurseMap) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  nurses: UserRegistration[] = [];
  alloctorsPrescriptionDetails: DoctorsPrescriptionDetail[] = [];
  alloctorsPrescriptionDetailsKeys: AppSelectOptionKeys = { valueField: 'drugId', textField: 'drugName' };
  allDoctorsPrescriptions: DoctorsPrescription[] = [];
  doctorsPrescriptionsKeys: AppSelectOptionKeys = { valueField: 'prescId', textField: 'prescriptioName' };
  selectedNurse: string;
  selectedScheduleTime: any;
  selectedEndScheduleTime: any;
  scheduledMedicineTime: any;
  selectedMedicineGivenTime: any;
  workshifts = [];
  selectedWorkShift: number;
  isDetailsLoaded = false;
  selectedPrescriptionId: any;
  onTime: boolean;
  overdue: boolean;
  notes: string;
  private selectedDoctorsPrescriptionDetail: DoctorsPrescriptionDetail;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private patientNurseMapService: PatientNurseMapService,
    private helperService: HelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private inPatientMedicineScheduleService: InPatientMedicineScheduleService,
    private prescriptionService: PrescriptionService,
    private snackBarService: SnackBarService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }

  ngOnInit(): void {
    if (!this.data) {
      return;
    }
    this.workshifts = this.helperService.getEnumsToArray(WorkShift);
    this.loadDefaults();
  }
  scheduledOnChange($event) {
    if ($event) {
      this.selectedScheduleTime = $event;
      this.formGroup.controls['scheduletime'].setValue(this.selectedScheduleTime);
    }
  }

  scheduledEndTimeOnChange($event) {
    if ($event) {
      this.selectedEndScheduleTime = $event;
      this.formGroup.controls['schedulendtime'].setValue(this.selectedEndScheduleTime);
    }
  }

  onSelectedPrescriptionChange($event: DoctorsPrescription) {
    this.alloctorsPrescriptionDetails = [];
    this.prescriptionService.loadPrescriptionDetailsById($event?.prescId).subscribe(prescriptionDrugs => {
      this.alloctorsPrescriptionDetails = prescriptionDrugs;
    });
    //Call API to get medicine list for th prescription
  }
  OnSelectedItemMedicineChange($event) {
    this.selectedDoctorsPrescriptionDetail = $event;
  }
  editDataForm() {
    this.selectedScheduleTime = this.data?.scheduletime;
    this.selectedEndScheduleTime = this.data?.schedulendtime;
    this.selectedNurse = this.data?.nurseid;
    this.formGroup.controls['scheduledhours'].setValue(this.data?.scheduledhours);
    this.formGroup.controls['schedulendtime'].setValue(this.data?.schedulendtime);
    this.formGroup.controls['scheduletime'].setValue(this.selectedScheduleTime);
    this.formGroup.controls['workshift'].setValue(this.data?.workshift);
    this.formGroup.controls['nurseid'].setValue(this.selectedNurse);
    this.formGroup.controls['notes'].setValue(this.data?.notes);
    const detailRowItems = this.data.patientMedicineSchedules;
    if (!detailRowItems || detailRowItems.length === 0) {
      return;
    }
    for (let index = 0; index < detailRowItems.length; index++) {
      this.addNewRow();
      if (this.patientMedicineSchedules.controls[index]['controls'].prescriptionid) {
        this.patientMedicineSchedules.controls[index]['controls'].prescriptionid.setValue(detailRowItems[index].prescriptionid);
      }
      if (this.patientMedicineSchedules.controls[index]['controls'].drugid) {
        this.patientMedicineSchedules.controls[index]['controls'].drugid.setValue(detailRowItems[index].drugid);
      }
      if (this.patientMedicineSchedules.controls[index]['controls'].schedulestarttime) {
        this.patientMedicineSchedules.controls[index]['controls'].schedulestarttime.setValue(detailRowItems[index].schedulestarttime);
      }
      if (this.patientMedicineSchedules.controls[index]['controls'].medicinegiventime) {
        this.patientMedicineSchedules.controls[index]['controls'].medicinegiventime.setValue(detailRowItems[index].medicinegiventime);
      }
      if (this.patientMedicineSchedules.controls[index]['controls'].ontime) {
        this.patientMedicineSchedules.controls[index]['controls'].ontime.setValue(detailRowItems[index].ontime);
      }
      if (this.patientMedicineSchedules.controls[index]['controls'].overdue) {
        this.patientMedicineSchedules.controls[index]['controls'].overdue.setValue(detailRowItems[index].overdue);
      }
      if (this.patientMedicineSchedules.controls[index]['controls'].scheduleNotes) {
        this.patientMedicineSchedules.controls[index]['controls'].scheduleNotes.setValue(detailRowItems[index].scheduleNotes);
      }
    }
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientNurseMapForm();
  }

  OnSelectedDrugItemChange($event: DoctorsPrescriptionDetail) {
    this.selectedDoctorsPrescriptionDetail = $event;
  }
  OnScheduledMedicineTimeChange($event, rowIndex) {
    if ($event) {
      this.scheduledMedicineTime = $event;
      this.patientMedicineSchedules.controls[rowIndex]['scheduledMedicineTime'].setValue(this.scheduledMedicineTime);
    }
  }
  scheduledOnMedGiveTimeChange($event, rowIndex) {
    if ($event) {
      this.selectedMedicineGivenTime = $event;
      this.patientMedicineSchedules.controls[rowIndex]['medicinegiventime'].setValue(this.selectedMedicineGivenTime);
    }
  }

  addRowItem() {
    if (!this.allowNewRow) {
      return;
    }
    if (!this.selectedDoctorsPrescriptionDetail) {
      return;
    }
    this.addNewRow();
  }

  deleteRowItem(index) {
    this.patientMedicineSchedules.removeAt(index);
  }

  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: InPatientNurseMap) {
    if (this.data?.ipnmapid > 0) {
      data.ipnmapid = this.data.ipnmapid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.patientNurseMapService.save(data).subscribe(() => this.closeEdit.emit(false));
  }

  getMedicineNameById(control: AbstractControl) {
    if (this.alloctorsPrescriptionDetails && this.alloctorsPrescriptionDetails.length > 0) {
      const id = control?.value['drugid'] ? parseInt(control?.value['drugid']) : 0;
      const medicine = this.alloctorsPrescriptionDetails.find(x => x.drugId === id);
      return medicine ? medicine.drugName : '';
    }
    return '';
  }

  get workShifts() {
    return WorkShift;
  }
  ///////// This is new ////////
  get patientMedicineSchedules() {
    return this.formGroup.get('patientMedicineSchedules') as UntypedFormArray;
  }

  get displayRowList(): boolean {
    return this.patientMedicineSchedules?.controls?.length > 0;
  }

  get allowSave() {
    let isValidItem = true;
    if (this.displayRowList) {
      for (let index = 0; index < this.patientMedicineSchedules.controls.length; index++) {
        if (!this.patientMedicineSchedules.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && this.displayRowList && isValidItem ? undefined : 'disabled';
  }
  get editFormDetail(): boolean {
    return true;
  }
  private get allowNewRow(): boolean {
    for (let index = 0; index < this.patientMedicineSchedules.controls.length; index++) {
      const prescriptionId = this.patientMedicineSchedules.controls[index]['controls'].prescriptionid;
      const druId = this.patientMedicineSchedules.controls[index]['controls'].drugid;
      if (this.selectedPrescriptionId === prescriptionId?.value && this.selectedDoctorsPrescriptionDetail?.drugId === druId?.value) {
        this.snackBarService.infoNotification('Medicine schedule', 'medicine already scheduled');
        return false;
      }
    }
    return true;
  }

  private loadPatientMedicineScheduleByNurseMapId(): Observable<InPatientMedicineSchedule[]> {
    if (!this.data.hasOwnProperty('ipnmapid') || this.data.ipnmapid === 0) {
      return of(undefined);
    }
    return this.inPatientMedicineScheduleService.getAllByPatientNurseMapId(this.data.ipnmapid);
  }
  private addNewRow() {
    this.patientMedicineSchedules.push(
      this.formBuilder.group({
        drugid: [this.selectedDoctorsPrescriptionDetail?.drugId, [Validators.required]],
        prescriptionid: [this.selectedPrescriptionId, [Validators.required]],
        scheduledMedicineTime: [],
        medicinegiventime: [],
        ontime: [''],
        overdue: [''],
        scheduleNotes: ['']
      })
    );
  }
  private loadDefaults() {
    this.prescriptionService.loadAllPrescriptions(QueryFilterAttribute.bookingId, this.data?.bookingid).subscribe(response => {
      this.allDoctorsPrescriptions = response;
    });
    this.loadPatientMedicineScheduleByNurseMapId().subscribe(response => {
      const isEdit = this.data && this.data.hasOwnProperty('ipnmapid') && this.data.ipnmapid > 0;
      if (isEdit) {
        this.data.patientMedicineSchedules = response ? response : [];
        this.editDataForm();
        this.isDetailsLoaded = true;
      }
    });
  }
}
