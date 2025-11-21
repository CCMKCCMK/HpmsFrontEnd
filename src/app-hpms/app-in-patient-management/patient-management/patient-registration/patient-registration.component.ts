import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { PatientRegistration } from './model/patient-registration.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { PatientRegistrationService } from './services/patient-registration.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PatientIdTypes, QrCodeConfig, RoutePaths } from 'app-hpms/constants/App.Enums';
import { PatientCardPrintHelperService } from './services/patient-card.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HelperService } from '@shared/services/helper.service';
import { PatientSaveResponse } from './model/patient-save-response.model';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ActivatedRoute } from '@angular/router';
import { PatientOGoinGTreatmentTransactionService } from 'app-hpms/app-in-patient-management/Services/patient-on-going-treatment.transaction.service';
import { BookingService } from '../view-bookings/services/booking.service';
import { Disease } from 'app-hpms/app-admin/view-disease/disease/Disease';
import { AppointmentRegistrationService } from './services/appointment-registration.service';
import { delay } from 'rxjs/operators';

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
  imagePath: any;
  imgURL: any;
  selectedIdType: any;
  idTypesMapping = PatientIdTypes;
  allDiagnostics: Disease[] = [];
  selectedDisease: Disease = <Disease>{ diseaseId: 0 };
  data: PatientRegistration = <PatientRegistration>{};
  isNewPatientRegistration: boolean;
  displayBookingRedirectionAlert: boolean = false;
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientRegistrationService: PatientRegistrationService,
    private bookingService: BookingService,
    private appointmentRegistrationService: AppointmentRegistrationService,
    private dateFieldHelperService: DateFieldHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private patientCardPrintHelperService: PatientCardPrintHelperService,
    private patientOGoinGTreatmentTransactionService: PatientOGoinGTreatmentTransactionService,
    private helperService: HelperService,
    private activatedRoute: ActivatedRoute,
    private snackBarService: SnackBarService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientRegistration);
  }

  ngOnInit() {
    this.createForm();
    this.displayBookingRedirectionAlert = false;
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('patientId'));
    this.isNewPatientRegistration = id === 0;
    this.patientRegistrationService.get(id).subscribe(data => {
      this.data = data;
      this.loadDefaults();
    });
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
    this.imgURL = this.data?.imageUrl ? this.data.imageUrl : '';
    this.formGroup.controls['patientaddress'].setValue(this.data?.patientaddress);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this.formGroup.controls['customid'].setValue(this.data?.customid);
    this.formGroup.controls['idProof'].setValue(this.data?.idProof);
    this.selectedIdType = this.idTypes[this.data?.idType];
    this.formGroup.controls['idType'].setValue(this.selectedIdType);
    this.formGroup.controls['profession'].setValue(this.data?.profession);
    this.formGroup.controls['referedBy'].setValue(this.data?.referedBy);
    this.formGroup.controls['familyPhysician'].setValue(this.data?.familyPhysician);
    this.formGroup.controls['familyPhysicianPhone'].setValue(this.data?.familyPhysicianPhone);
    this.formGroup.controls['pregnant'].setValue(this.data?.pregnant);
    this.formGroup.controls['nursingChild'].setValue(this.data?.nursingChild);
    this.formGroup.controls['allergicMedicines'].setValue(this.data?.allergicMedicines);
    this.formGroup.controls['mainComplaints'].setValue(this.data?.mainComplaints);
    const loginCredentials = this.helperService.getPatientLoginCredentials(this.data?.patientid, this.data?.patientname);
    this.setPatientLoginCredentails(loginCredentials?.username, loginCredentials?.password);
  }
  loadDefaults() {
    this.bookingService.getAllDiagnosis().subscribe(data => (this.allDiagnostics = data));
    this.genderList = this.patientRegistrationService.genders;
    this.dateFieldConfig = this.dateFieldHelperService.dateControlConfig;
    this.onAgeChange();
    if (this.data !== undefined && this.data.patientid > 0) {
      this.loadFormOnEdit();
    }
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientRegistrationFrom();
  }

  OnSelectedDiseaseChange($event: Disease) {
    if ($event) {
      this.selectedDisease = $event;
    }
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  get hasRadiology(): boolean {
    return this.helperService?.appGeneralSettings?.hasRadiology;
  }

  get hasLaboratory(): boolean {
    return this.helperService?.appGeneralSettings?.hasLaboratory;
  }

  get hasPharmacy(): boolean {
    return this.helperService?.appGeneralSettings?.hasPharmacy;
  }
  get opOnlyFeature(): boolean {
    return this.helperService?.appGeneralSettings?.opOnlyFeature;
  }

  get isDental(): boolean {
    return this.helperService?.appGeneralSettings?.isDental;
  }
  get idTypes() {
    const idTypes = Object.values(PatientIdTypes).filter(x => typeof x === 'string');
    return idTypes;
  }
  onSubmit(data: PatientRegistration) {
    if (this.data !== undefined && this.data.patientid > 0) {
      data.patientid = this.data.patientid;
    }
    if (!this.formGroup.valid || !this.validateDiagnosisOnNewPatient) {
      return;
    }
    data.idType = this.idTypesMapping[data.idType];
    if (this.imgURL) {
      data['imageUrl'] = this.imgURL;
    }
    this.patientRegistrationService.save(data).subscribe((res: PatientSaveResponse) => {
      if (res?.patientId > 0) {
        this.data.patientname = data.patientname;
        this.data.patientid = res?.patientId;
        this.data.patientemailid = res?.userMembershipLogin?.username;
        this.data.patientPassword = res?.userMembershipLogin?.password;
        this.setPatientLoginCredentails(res?.userMembershipLogin?.username, res?.userMembershipLogin?.password);
      }

      this.patientOGoinGTreatmentTransactionService.save(res?.patientId);
      if (this.isNewPatientRegistration) {
        const isInPatient = false;
        this.displayBookingRedirectionAlert = true;
        this.appointmentRegistrationService
          .bookAppointmentOnRegistration(this.data, this.selectedDisease?.diseaseId, this.selectedDisease?.diseaseName)
          .pipe(delay(500))
          .subscribe(data => {
            this.helperService.redirectToRouteWithParam(['layout/patientHome/patientBooking', data?.bookingid, isInPatient]);
          });
        return;
      }
      this.closeEdit.emit(false);
    });
  }
  get isEditPatient(): boolean {
    const isEdit = this.data?.patientid > 0;
    return isEdit;
  }

  preview(files) {
    if (files.length === 0) {
      return;
    }

    const mimeType = files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      this.snackBarService.errorNotification('Id Proof', 'Only images are supported.');
      return;
    }

    const reader = new FileReader();
    this.imagePath = files;
    reader.readAsDataURL(files[0]);
    reader.onload = _event => {
      this.imgURL = reader.result;
    };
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
    var age = this.dateFieldHelperService.calculateAge(this.formGroup?.controls?.dob?.value);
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
  backToPatients() {
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientRegistration']);
  }
  setFromattedDateOfBirth(dateValue) {
    this.selectedDob = this.dateFieldHelperService.formatDateValue(dateValue);
    this.formGroup.controls['dob'].setValue(this.selectedDob);
  }
  private setPatientLoginCredentails(userName, password) {
    this.formGroup.controls['patientemailid'].setValue(userName);
    this.formGroup.controls['patientPassword'].setValue(password);
  }
  private onAgeChange() {
    this.formGroup.controls['age']?.valueChanges?.subscribe(ageValue => {
      if (ageValue > 0) {
        const dateByAge = this.dateFieldHelperService.getDateByDaysNumber(ageValue);
        this.setFromattedDateOfBirth(dateByAge);
      }
    });
  }
  private get validateDiagnosisOnNewPatient() {
    if (!this.isNewPatientRegistration) {
      return true;
    }
    if (this.selectedDisease?.diseaseId === 0) {
      this.snackBarService.infoNotification('', 'Please select diagnosis to register new patient');
      return false;
    }
    return true;
  }
}
