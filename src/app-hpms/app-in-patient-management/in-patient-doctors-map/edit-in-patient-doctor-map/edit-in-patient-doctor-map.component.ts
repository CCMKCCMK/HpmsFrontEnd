import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { InPatientDoctorsMap } from 'app-hpms/app-in-patient-management/model/in-patient-doctors-map.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { InPatientDoctorMapService } from '../services/in-patient-doctors-map.service';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';

@Component({
  selector: 'hpms-edit-in-patient-doctor-map',
  templateUrl: './edit-in-patient-doctor-map.component.html',
  styleUrls: ['./edit-in-patient-doctor-map.component.scss'],
  providers: [InPatientDoctorMapService]
})
export class EditInPatientDoctorMapComponent implements OnInit {
  @Input() bookingId: number;
  @Input() patientId: number;
  allDoctors: DoctorsMaster[] = [];
  data: InPatientDoctorsMap = <InPatientDoctorsMap>{};
  selectedDoctorValue: any;
  selectedScheduleDate: any;
  formGroup: UntypedFormGroup;

  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();

  constructor(
    private doctorManagementService: DoctorManagementService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private inPatientDoctorMapService: InPatientDoctorMapService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }
  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedScheduleDate = this.data.scheduletime ? new Date(this.data.scheduletime) : undefined;
    this.selectedDoctorValue = this.data?.dsrid?.toString() || '';
    this.formGroup.controls['patientid'].setValue(this?.patientId);
    this.formGroup.controls['scheduledescription'].setValue(this.data?.notes);
    this.formGroup.controls['scheduletime'].setValue(this.data?.scheduletime);
    this.formGroup.controls['dsrid'].setValue(this.data?.dsrid);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientDoctorMapForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  scheduledOnChange($event) {
    this.selectedScheduleDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['scheduletime'].setValue($event);
    }
  }
  onSubmit(data: InPatientDoctorsMap) {
    data.ipdid = this.data?.ipdid || 0;
    data.patientid = this.patientId;
    data.bookingid = this.bookingId;
    if (!this.formGroup.valid) {
      return;
    }
    this.inPatientDoctorMapService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    this.doctorManagementService.getAll().subscribe(data => {
      this.allDoctors = data;
      if (this.data?.ipdid > 0) {
        this.editDataForm();
      }
    });
  }
}
