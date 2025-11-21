import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { PatientBooking } from './models/patient-booking';
import { BookingService } from '../services/booking.service';
import { forkJoin } from 'rxjs';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { DateFieldHelperService as DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { Extension } from '@shared/extensions/extension';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { BookingStatus } from '@shared/constants/booking-status.enum';
import { HelperService } from '@shared/services/helper.service';
import { PatientCardPrintHelperService } from '../../patient-registration/services/patient-card.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { PatientAppointmentDetailService } from '../../patient-appointment-detail.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Disease } from 'app-hpms/app-admin/view-disease/disease/Disease';
import { DischargeBillValidationService } from '../services/discharge-bill-validation.service';

@Component({
  selector: 'hpms-online-booking',
  templateUrl: './online-booking.component.html',
  styleUrls: ['./online-booking.component.scss'],
  providers: [PatientCardPrintHelperService, DischargeBillValidationService]
})
export class OnlineBookingComponent implements OnInit {
  formGroup: UntypedFormGroup;
  appDateFieldConfig: DateFieldConfig;
  dischDateFieldConfig: DateFieldConfig;
  selectedDiseaseValue: number;
  selectedDoctorValue: string;
  selectedBookingValue: string;
  selectedPatientValue: number;
  allDiagnostics: Disease[] = [];
  allPatients: PatientDropdown[] = [];
  allDoctors: DoctorsMaster[] = [];
  bookingStatusList: string[] = ['', '', ''];
  selectedAppointmentDate: any;
  selectedDischargeDate: any;

  data: PatientBooking = <PatientBooking>{};
  isInPatient: boolean;
  private _showThermalPrint = false;
  private _thermalPrintData: ThermalPrintData;
  constructor(
    private doctorManagementService: DoctorManagementService,
    private bookingService: BookingService,
    private patientRegistrationService: PatientRegistrationService,
    private patientCardPrintHelperService: PatientCardPrintHelperService,
    private formBuilderService: HpmsFormBuilderService,
    private dateFieldHelperService: DateFieldHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private helperService: HelperService,
    private activatedRoute: ActivatedRoute,
    private patientAppointmentDetailService: PatientAppointmentDetailService,
    private dischargeBillValidationService: DischargeBillValidationService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientBooking);
  }

  ngOnInit() {
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('bookingId'));
    this.isInPatient = JSON.parse(this.activatedRoute.snapshot.paramMap.get('isInPatient'));
    if (id === 0 || id > 0) {
      if (!Extension.isValidObject(this.patientAppointmentDetailService?.patientAppointmentData)) {
        this.bookingService.getBooking(id).subscribe(bookingData => {
          this.data = bookingData;
          this.initializeBookingOnRedirection();
        });
      } else {
        this.data = this.patientAppointmentDetailService.patientAppointmentData;
        this.initializeBookingOnRedirection();
      }
    }
  }
  loadDropDowns() {
    forkJoin([
      this.doctorManagementService.getAll(),
      this.bookingService.getAllDiagnosis(),
      this.patientRegistrationService.getPatientList()
    ]).subscribe(response => {
      this.bookingStatusList = this.bookingService.getBookingStatus(this.isInPatient);
      this.allDoctors = response[0] || [];
      this.allDiagnostics = response[1];
      this.allPatients = Extension.isValidObject(response[2]) ? response[2] : undefined;
      if (this.data !== undefined && (this.data.bookingid > 0 || this.data.patientid > 0)) {
        this.editPatientForm();
      }
    });
  }
  editPatientForm() {
    this.updateInPatientBookignStatus(this.data);
    this.selectedDiseaseValue = this.data?.diseaseid;
    this.selectedDoctorValue = this.data?.doctortoconsult;
    this.selectedBookingValue = this.data?.bookingstatus || undefined;
    this.selectedPatientValue = this.data?.patientid || -1;
    this.formGroup.controls['patientid'].setValue(this.selectedPatientValue, { disabled: true });
    this.formGroup.controls['patientPhone'].setValue(this.data?.patientPhone);
    this.formGroup.controls['diseaseid'].setValue(this.selectedDiseaseValue);
    this.formGroup.controls['doctortoconsult'].setValue(this.selectedDoctorValue);
    this.formGroup.controls['bookingstatus'].setValue(this.selectedBookingValue);
    this.formGroup.controls['consultingfee'].setValue(this.data.consultingfee ? this.data.consultingfee : 0);
    this.formGroup.controls['generalinstruction'].setValue(this.data.generalinstruction ? this.data.generalinstruction : '');
    this.selectedAppointmentDate = this.data.appointmentdate ? new Date(this.data.appointmentdate) : undefined;
    this.formGroup.controls['appointmentdate'].setValue(this.selectedAppointmentDate);
    this.selectedDischargeDate = this.data.dischargedate ? new Date(this.data.dischargedate) : undefined;
    this.formGroup.controls['dischargedate'].setValue(this.selectedDischargeDate);
    this.formGroup.controls['height'].setValue(this.data?.height);
    this.formGroup.controls['weight'].setValue(this.data?.weight);
    this.formGroup.controls['pr'].setValue(this.data?.pr);
    this.formGroup.controls['temprature'].setValue(this.data?.temprature);
    this.formGroup.controls['bp'].setValue(this.data?.bp);
    this.formGroup.controls['spo2'].setValue(this.data?.spo2);
    this.formGroup.controls['isInPatient'].setValue(this.isInPatient);
    this.formGroup.controls['consultingroom'].setValue(this.data?.consultingroom);
    this.formGroup.controls['patientToken'].setValue(this.data?.patientToken);
  }
  createForm() {
    this.formGroup = this.formBuilderService.getOnlineBookingForm();
  }
  get isBookingSaved(): boolean {
    return this.data?.bookingid > 0;
  }
  get hasPatientToken(): boolean {
    return this.data?.bookingid > 0;
  }

  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.data['patientName'] = $event?.text;
      this.formGroup.controls['patientid'].setValue($event.value);
      this.formGroup.controls['patientPhone'].setValue($event.contact);
    }
  }
  OnSelectedDiseaseChange($event: Disease) {
    if ($event) {
      this.formGroup.controls['diseaseid'].setValue($event?.diseaseId);
    }
  }
  appointmentDateChange($event) {
    this.selectedAppointmentDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['appointmentdate'].setValue($event);
      this.setPatientToken();
    }
  }
  onSelectedDoctorChange() {
    const doctor = this.allDoctors?.find(x => x.name === this.selectedDoctorValue);
    if (doctor) {
      if (this.formGroup?.controls) {
        this.formGroup.controls['consultingfee'].setValue(doctor.fee);
      }
    }
  }
  get getWidth(): any {
    return this.helperService.getWidth;
  }
  dischargeDateChange($event) {
    this.selectedDischargeDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['dischargedate'].setValue($event);
    }
  }
  printToken() {
    this._showThermalPrint = false;
    this.patientCardPrintHelperService
      .printPatientToken(
        this.patientName,
        this.formGroup.controls['patientToken']?.value,
        this.dateFieldHelperService.formatDateValue(this.selectedAppointmentDate),
        this.selectedDoctorValue,
        this.formGroup.controls['consultingfee']?.value
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._showThermalPrint = true;
      });
  }
  onModalClose($event) {
    this._showThermalPrint = false;
  }
  onSubmit(patientBooking: PatientBooking) {
    this.updateInPatientBookignStatus(patientBooking);
    if (this.data?.bookingid > 0) {
      patientBooking.bookingid = this.data.bookingid;
    }
    if (this.isInPatient) {
      patientBooking['patientToken'] = 'NA';
      this.formGroup.controls['patientToken'].setValue('NA');
    }
    patientBooking['doctorLoginEmailId'] = this.doctorEmail;
    patientBooking.isInPatient = this.isInPatient;
    if (!this.formGroup.valid || !this.validFormControl) {
      return;
    }
    this.bookingService.saveAppointment(patientBooking).subscribe(savedData => {
      this.data = savedData;
      this.helperService.redirectToRouteWithParam(['layout/patientHome/patientBooking', this.data.bookingid, this.isInPatient]);
    });
  }
  redirectToDischargeBill() {
    return this.dischargeBillValidationService.redirectToDischargeBill(this.data?.patientid, this.data?.bookingid);
  }
  get hasData() {
    return this.allPatients && this.allPatients.length > 0;
  }
  //Input for patient Intrim Bills
  get patientId(): number {
    return this.data?.patientid;
  }
  get patientName(): string {
    const patient = this.allPatients?.find(x => x?.value === this.selectedPatientValue);
    return this.data?.patientName || patient?.text;
  }
  get bookingId() {
    return this.data?.bookingid;
  }
  get appointmentDate() {
    return this.data?.appointmentdate;
  }
  get showThermalPrint() {
    return this._showThermalPrint;
  }
  get thermalPrintData() {
    return this._thermalPrintData;
  }
  get isDischarged(): boolean {
    return this.data?.bookingstatus === BookingStatus.Discharged;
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
  //Ends Input for patient Intrim Bills
  //Disable tabs based on Patient Type and Bookign Id
  get inPatientSpecific(): boolean {
    return !this.helperService.appGeneralSettings?.opOnlyFeature && this.isInPatient && this.data?.bookingid > 0;
  }
  get disableSubmitButton() {
    return !this.isInPatient ? false : this.isDischarged;
  }
  //Ends Disable tabs based on Patient Type and Bookign Id
  private initializeBookingOnRedirection() {
    this.appDateFieldConfig = this.dateFieldHelperService.dateControlConfig;
    this.appDateFieldConfig.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.appDateFieldConfig.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(5);
    this.dischDateFieldConfig = this.dateFieldHelperService.dateControlConfig;
    this.dischDateFieldConfig.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.dischDateFieldConfig.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(15);
    const selectedAppointmentDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.createForm();
    this.appointmentDateChange(selectedAppointmentDate);
    this.setPatientToken();
    this.loadDropDowns();
  }
  private updateInPatientBookignStatus(patientBooking: PatientBooking) {
    if (this.isInPatient) {
      var bookingstatus = this.bookingService.getIpBookingStatus(
        this.selectedBookingValue,
        this.selectedAppointmentDate,
        this.selectedDischargeDate
      );
      patientBooking.bookingstatus = bookingstatus;
      this.formGroup.controls['bookingstatus'].setValue(bookingstatus);
    }
  }
  private get validFormControl(): boolean {
    const invalidSelect = '-1';
    const bookingStatus = this.bookingService.validBookingStatus(this.formGroup.controls['bookingstatus']?.value);
    if (!bookingStatus) {
      this.formGroup.controls['bookingstatus'].setErrors({ incorrect: true });
      return bookingStatus;
    }
    if (!this.formGroup.controls['diseaseid']?.value || this.formGroup.controls['diseaseid'].value === invalidSelect) {
      this.formGroup.controls['diseaseid'].setErrors({ incorrect: true });
      return false;
    }
    if (!this.formGroup.controls['doctortoconsult']?.value || this.formGroup.controls['doctortoconsult'].value === invalidSelect) {
      this.formGroup.controls['doctortoconsult'].setErrors({ incorrect: true });
      return false;
    }
    if (!this.formGroup.controls['patientid']?.value || this.formGroup.controls['patientid'].value === invalidSelect) {
      this.formGroup.controls['patientid'].setErrors({ incorrect: true });
      return false;
    }

    return true;
  }
  private get doctorEmail(): string {
    const doctorInfo = this.allDoctors?.find(x => x?.name === this.selectedDoctorValue);
    return doctorInfo?.loginEmailId;
  }
  private setPatientToken() {
    if (this.data?.bookingid > 0) {
      return;
    }
    this.bookingService.getPatinetToken(this.selectedAppointmentDate).subscribe(tokenNumber => {
      this.data.patientToken = tokenNumber?.toString();
      this.formGroup.controls['patientToken'].setValue(this.data?.patientToken);
    });
  }
}
