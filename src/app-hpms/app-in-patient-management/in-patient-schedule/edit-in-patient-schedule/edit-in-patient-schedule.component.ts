import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { Disease } from 'app-hpms/app-admin/prescription-management/disease/Disease';
import { InPatientSchedule } from 'app-hpms/app-in-patient-management/model/in-patient-schedule.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { InPatientScheduleService } from '../services/in-patient-schedule.service';

@Component({
  selector: 'hpms-edit-in-patient-schedule',
  templateUrl: './edit-in-patient-schedule.component.html',
  styleUrls: ['./edit-in-patient-schedule.component.scss'],
  providers: [InPatientScheduleService]
})
export class EditInPatientScheduleComponent implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  data: InPatientSchedule = <InPatientSchedule>{};
  allDiagnostics: Disease[] = [];
  selectedDiagnosis: any;
  selectedAdmissionDate: any;
  selectedDischargeDate: any;
  formGroup: UntypedFormGroup;

  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();

  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private inPatientScheduleService: InPatientScheduleService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }
  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedDiagnosis = this.data.diagnosis;
    this.selectedAdmissionDate = this.data.admissiondate ? new Date(this.data.admissiondate) : undefined;
    this.selectedDischargeDate = this.data.dischargedate ? new Date(this.data.dischargedate) : undefined;
    this.formGroup.controls['patientid'].setValue(this?.patientId);
    this.formGroup.controls['admissiondate'].setValue(this.data?.admissiondate);
    this.formGroup.controls['diagnosis'].setValue(this.data.diagnosis);
    this.formGroup.controls['findings'].setValue(this.data?.findinds);
    this.formGroup.controls['summary'].setValue(this.data?.summary);
    this.formGroup.controls['surgeryprocedure'].setValue(this.data?.surgeryprocedure);
    this.formGroup.controls['isdischarged'].setValue(this.data?.isdischarged);
    this.formGroup.controls['dischargedate'].setValue(this.data?.dischargedate);
    this.formGroup.controls['predecitedbillamount'].setValue(this.data?.predecitedbillamount);
    this.formGroup.controls['finalbillamount'].setValue(this.data?.finalbillamount);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientScheduleForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedDiseaseChange($event) {
    if ($event) {
      this.formGroup.controls['diagnosis'].setValue($event?.diseaseId);
    }
  }
  admissionDateOnChange($event) {
    this.selectedAdmissionDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['admissiondate'].setValue($event);
    }
  }

  dischargeDateOnChange($event) {
    this.selectedDischargeDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['dischargedate'].setValue($event);
    }
  }
  onSubmit(data: InPatientSchedule) {
    data.ipsid = this.data?.ipsid || 0;
    data.patientid = this.patientId;
    data.bookingid = this.bookingId;
    if (!this.formGroup.valid) {
      return;
    }
    this.inPatientScheduleService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.ipsid > 0) {
      this.editDataForm();
    }
    this.inPatientScheduleService.getAllDisease().subscribe(data => (this.allDiagnostics = data));
  }
}
