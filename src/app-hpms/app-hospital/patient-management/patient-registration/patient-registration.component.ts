import { Component, OnInit, Inject, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PatientRegistration } from './model/patient-registration.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { PatientRegistrationService } from './services/patient-registration.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-patient-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.scss']
})
export class PatientRegistrationComponent implements OnInit {
  formGroup: FormGroup;
  selectedPatientType: string;
  selectedGender: string;
  selectedDob: any;
  genderList: String[] = [];
  dateFieldConfig: DateFieldConfig;
  data: PatientRegistration = <PatientRegistration>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientRegistrationService: PatientRegistrationService,
    private fieldHelperService: FieldHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientRegistration);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  dataForm() {
    this.selectedGender = this.data.gender ? this.data.gender : '-1';
    this.selectedDob = this.data.dob ? this.data.dob : '';
    this.formGroup.controls['gender'].setValue(this.selectedGender);
    this.formGroup.controls['patientname'].setValue(this.data.patientname ? this.data.patientname : '');
    this.formGroup.controls['age'].setValue(this.data.age ? this.data.age.toString() : '0');
    this.formGroup.controls['patientaddress'].setValue(this.data.patientaddress ? this.data.patientaddress : '');
    this.formGroup.controls['contact'].setValue(this.data.contact ? this.data.contact : '');
    this.formGroup.controls['patientemailid'].setValue(this.data.patientemailid ? this.data.patientemailid : '');
    this.formGroup.controls['customid'].setValue(this.data.customid ? this.data.customid : '');
  }
  // onSelectedGender(event) {
  //   this.setSelectedItem(this.selectedGender, 'gender');
  // }
  loadDefaults() {
    this.genderList = this.patientRegistrationService.genders;
    this.dateFieldConfig = this.fieldHelperService.dateControlConfig;
    this.createForm();
    if (this.data !== undefined && this.data.patientid > 0) {
      this.dataForm();
    }
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientRegistrationFrom();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PatientRegistration) {
    if (this.data !== undefined && this.data.patientid > 0) {
      data.patientid = this.data.patientid;
    }
    data.patienttype = 'IN';
    if (!this.formGroup.valid) {
      return;
    }
    this.patientRegistrationService.save(data).subscribe(() => {
      if (data.patientid === 0) {
        this.data = <PatientRegistration>{};
        this.createForm();
      }
    });
  }
  // private setSelectedItem(event, key) {
  //   this.formGroup.controls[key].setValue(event);
  // }
}
