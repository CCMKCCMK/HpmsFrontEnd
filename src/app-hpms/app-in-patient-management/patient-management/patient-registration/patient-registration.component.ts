import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { PatientRegistration } from './model/patient-registration.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { PatientRegistrationService } from './services/patient-registration.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { QrCodeConfig, RoutePaths } from 'app-hpms/constants/App.Enums';
import { PatientCardPrintHelperService } from './services/patient-card.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HelperService } from '@shared/services/helper.service';
import { PatientSaveResponse } from './model/patient-save-response.model';

@Component({
  selector: 'hpms-patient-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.scss'],
  providers: [PatientCardPrintHelperService]
})
export class PatientRegistrationComponent implements OnInit {
  formGroup: UntypedFormGroup;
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
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientRegistrationService: PatientRegistrationService,
    private fieldHelperService: FieldHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private patientCardPrintHelperService: PatientCardPrintHelperService,
    private helperService: HelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientRegistration);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  loadFormOnEdit() {
    this.selectedGender = this.data.gender ? this.data.gender : '-1';
    const selectedDob = this.data.dob ? this.data.dob : '';
    this.formGroup.controls['patientname'].setValue(this.data?.patientname);
    this.formGroup.controls['age'].setValue(this.data?.age);
    this.formGroup.controls['gender'].setValue(this.selectedGender);
    if (!this.data?.age || this.data?.age <= 0) {
      this.calculateAge();
    }
    this.setFromattedDateOfBirth(selectedDob);
    this.formGroup.controls['patientaddress'].setValue(this.data?.patientaddress);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this.formGroup.controls['customid'].setValue(this.data?.customid);
    const loginCredentials = this.helperService.getPatientLoginCredentials(this.data?.patientid, this.data?.patientname);
    this.setPatientLoginCredentails(loginCredentials?.username, loginCredentials?.password);
  }
  loadDefaults() {
    this.genderList = this.patientRegistrationService.genders;
    this.dateFieldConfig = this.fieldHelperService.dateControlConfig;
    this.createForm();
    this.onAgeChange();
    if (this.data !== undefined && this.data.patientid > 0) {
      this.loadFormOnEdit();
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
    if (!this.formGroup.valid) {
      return;
    }
    this.patientRegistrationService.save(data).subscribe((res: PatientSaveResponse) => {
      if (res?.patientId > 0) {
        this.data.patientname = data.patientname;
        this.data.patientid = res?.patientId;
        this.data.patientemailid = res?.userMembershipLogin?.username;
        this.data.patientPassword = res?.userMembershipLogin?.password;
        this.setPatientLoginCredentails(res?.userMembershipLogin?.username, res?.userMembershipLogin?.password);
      }
      this.closeEdit.emit(false);
    });
  }
  isEditPatient(): boolean {
    return this.data?.patientid > 0;
  }

  dobChange($event) {
    if (this.formGroup?.controls) {
      this.setFromattedDateOfBirth($event);
      setTimeout(() => {
        this.calculateAge();
      });
    }
  }

  calculateAge() {
    var age = this.fieldHelperService.calculateAge(this.formGroup?.controls?.dob?.value);
    this.formGroup.controls['age'].setValue(age);
  }
  get qrCodeContent() {
    if (!this.isEditPatient) {
      return '';
    }
    const patientId = this.data?.patientid;
    const qrContentArray = [QrCodeConfig.qrCodePatientPrefix];
    for (let index = 0; index < QrCodeConfig.dataOccurance; index++) {
      qrContentArray.push(patientId);
    }
    return qrContentArray.join(',');
  }
  get patientId(): number {
    return this.data?.patientid;
  }
  get patientName(): string {
    return this.data?.patientname;
  }
  downloadQrCode() {
    this.patientCardPrintHelperService.printSingleCard(this.data, PrintAction.open);
  }
  private setPatientLoginCredentails(userName, password) {
    this.formGroup.controls['patientemailid'].setValue(userName);
    this.formGroup.controls['patientPassword'].setValue(password);
  }
  setFromattedDateOfBirth(dateValue) {
    this.selectedDob = this.fieldHelperService.formatDateValue(dateValue);
    this.formGroup.controls['dob'].setValue(this.selectedDob);
  }
  private onAgeChange() {
    this.formGroup.controls['age']?.valueChanges?.subscribe(ageValue => {
      if (ageValue > 0) {
        const dateByAge = this.fieldHelperService.getDateByDaysNumber(ageValue);
        this.setFromattedDateOfBirth(dateByAge);
      }
    });
  }
}
