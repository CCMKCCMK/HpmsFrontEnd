import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { OutPatientSchedule } from '../model/out-patient-schedule.model';
import { OutPatientScheduleService } from '../services/out-patient-schedule.service';

@Component({
  selector: 'hpms-edit-out-patient-schedule',
  templateUrl: './edit-out-patient-schedule.component.html',
  styleUrls: ['./edit-out-patient-schedule.component.scss'],
  providers: [OutPatientScheduleService]
})
export class EditOutPatientScheduleComponent implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  data: OutPatientSchedule = <OutPatientSchedule>{};
  selectedNextVisitDate: any;
  formGroup: UntypedFormGroup;

  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();

  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private outPatientScheduleService: OutPatientScheduleService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }
  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedNextVisitDate = this.data.nextVisit ? new Date(this.data.nextVisit) : undefined;
    this.formGroup.controls['patientid'].setValue(this?.patientId);
    this.formGroup.controls['nextVisit'].setValue(this.selectedNextVisitDate);
    this.formGroup.controls['remainderInDays'].setValue(this.data?.remainderInDays);
    this.formGroup.controls['summary'].setValue(this.data?.summary);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getOutPatientScheduleForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  nextVistDateOnChange($event) {
    this.selectedNextVisitDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['nextVisit'].setValue($event);
    }
  }
  onSubmit(data: OutPatientSchedule) {
    data.opsid = this.data?.opsid || 0;
    data.patientid = this.patientId;
    data.bookingid = this.bookingId;
    if (!this.formGroup.valid) {
      return;
    }
    this.outPatientScheduleService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.opsid > 0) {
      this.editDataForm();
    }
  }
}
