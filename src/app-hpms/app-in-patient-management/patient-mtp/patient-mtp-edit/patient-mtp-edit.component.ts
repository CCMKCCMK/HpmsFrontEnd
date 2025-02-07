import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { Mtp } from '../model/mtp.model';
import { InPatientMtpService } from '../services/in-patient-mtp.service';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { ActivatedRoute } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-patient-mtp-edit',
  templateUrl: './patient-mtp-edit.component.html',
  styleUrls: ['./patient-mtp-edit.component.scss']
})
export class PatientMtpEditComponent implements OnInit {
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  selectedMtpDate: any;
  allDoctors: DoctorsMaster[] = [];
  medicalPracticenor: number;
  secondMedicalPracticenor: number;
  data: Mtp = <Mtp>{};
  formGroup: UntypedFormGroup;
  private fromRoute: boolean = false;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private doctorManagementService: DoctorManagementService,
    private inPatientScheduleService: InPatientMtpService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private activatedRoute: ActivatedRoute,
    private helperService: HelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.manageInPatientMtp);
  }
  ngOnInit() {
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    this.fromRoute = id > 0;
    this.createForm();
    this.inPatientScheduleService.get(id).subscribe(data => {
      this.data = data;
      this.loadDefaults();
    });
  }
  editDataForm() {
    this.selectedMtpDate = this.data.dateofmtp ? new Date(this.data.dateofmtp) : undefined;
    this.medicalPracticenor = this.data?.medicalpracticenor;
    this.secondMedicalPracticenor = this.data?.secondopinionpracticenor;
    this.formGroup.controls['dateofmtp'].setValue(this.selectedMtpDate);
    this.formGroup.controls['gestationalge'].setValue(this.data?.gestationalge);
    this.formGroup.controls['medicalpracticenor'].setValue(this.data.medicalpracticenor);
    this.formGroup.controls['nameofscancenter'].setValue(this.data?.nameofscancenter);
    this.formGroup.controls['nooflivingchild'].setValue(this.data?.nooflivingchild);
    this.formGroup.controls['patientnameandaddress'].setValue(this.data?.patientnameandaddress);
    this.formGroup.controls['reasonformtp'].setValue(this.data?.reasonformtp);
    this.formGroup.controls['secondopinionpracticenor'].setValue(this.data?.secondopinionpracticenor);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInPatientMtpForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  dateOfMtpOnChange($event) {
    this.selectedMtpDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['dateofmtp'].setValue($event);
    }
  }

  onSubmit(data: Mtp) {
    data.mtpid = this.data?.mtpid || 0;
    if (!this.formGroup.valid) {
      return;
    }
    this.inPatientScheduleService
      .save(data)
      .subscribe(() => this.helperService.redirectToRouteWithParam(['layout/patientHome/patientMtpReports']));
  }

  private loadDefaults() {
    this.doctorManagementService.getAll().subscribe(data => {
      this.allDoctors = data;
    });
    if (this.data?.mtpid > 0) {
      this.editDataForm();
    }
  }
}
