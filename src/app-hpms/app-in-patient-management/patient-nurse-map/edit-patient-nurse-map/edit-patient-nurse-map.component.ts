import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HelperService } from '@shared/services/helper.service';
import { UserRegistration } from 'app-hpms/app-admin/admin/user-registration/user-registration';
import { WorkShift } from 'app-hpms/app-in-patient-management/constants/work-shift.enum';
import { InPatientNurseMap } from 'app-hpms/app-in-patient-management/model/in-patient-nurse-map.model';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PatientNurseMapService } from '../services/patient-nurse-map.service';

@Component({
  selector: 'hpms-edit-patient-nurse-map',
  templateUrl: './edit-patient-nurse-map.component.html',
  styleUrls: ['./edit-patient-nurse-map.component.scss'],
  providers: [PatientNurseMapService]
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
  selectedNurse: string;
  selectedScheduleTime: any;
  selectedEndScheduleTime: any;
  workshifts = [];
  selectedWorkShift: number;

  constructor(
    private patientNurseMapService: PatientNurseMapService,
    private helperService: HelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }

  ngOnInit(): void {
    this.workshifts = this.helperService.getEnumsToArray(WorkShift);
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
  get workShifts() {
    return WorkShift;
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
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientNurseMapForm();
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
}
