import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DoctorsSchedule } from 'app-hpms/app-doctor/model/doctors-schedule.model';
import { DoctorScheduleService } from '../services/doctor-schedule.service';
@Component({
  selector: 'hpms-edit-doctor-schedule',
  templateUrl: './edit-doctor-schedule.component.html',
  styleUrls: ['./edit-doctor-schedule.component.scss'],
  providers: [DoctorScheduleService]
})
export class EditDoctorScheduleComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: DoctorsSchedule = <DoctorsSchedule>{};
  selectedScheduleDate: any;
  sendRemainder: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private doctorScheduleService: DoctorScheduleService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.doctorSchedule);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.sendRemainder = this.data?.sendremainder;
    this.selectedScheduleDate = this.data.scheduledon ? new Date(this.data.scheduledon) : undefined;
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['scheduledescription'].setValue(this.data?.scheduledescription);
    this.formGroup.controls['scheduledon'].setValue(this.data?.scheduledon);
    this.formGroup.controls['sendremainder'].setValue(this.data?.sendremainder);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDoctorScheduleForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  scheduledOnChange($event) {
    this.selectedScheduleDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['scheduledon'].setValue($event);
    }
  }
  onSubmit(data: DoctorsSchedule) {
    data.id = this.data?.id || 0;
    if (!this.formGroup.valid) {
      return;
    }
    data.sendremainder = this.sendRemainder;
    this.doctorScheduleService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
}
