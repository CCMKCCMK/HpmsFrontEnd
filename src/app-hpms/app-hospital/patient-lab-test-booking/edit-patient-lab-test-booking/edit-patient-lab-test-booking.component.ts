import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { Extension } from '@shared/extensions/extension';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { forkJoin } from 'rxjs';
import { PatientLabTestBooking } from '../model/patient-lab-test-booking.model';
import { PatientLabTestBookingService } from '../services/patient-lab-test-booking.service';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { PatientCardPrintHelperService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-card.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';

@Component({
  selector: 'hpms-edit-patient-lab-test-booking',
  templateUrl: './edit-patient-lab-test-booking.component.html',
  styleUrls: ['./edit-patient-lab-test-booking.component.scss'],
  providers: [PatientLabTestBookingService, PatientCardPrintHelperService]
})
export class EditPatientLabTestBookingComponent implements OnInit {
  formGroup: UntypedFormGroup;
  appDateFieldConfig: DateFieldConfig;
  selectedDoctorValue: string;
  selectedBookingValue: string;
  selectedPatientValue: number;
  allPatients: PatientDropdown[] = [];
  allDoctors: DoctorsMaster[] = [];
  bookingStatusList: string[] = ['', '', ''];
  selectedAppointmentDate: any;
  data: PatientLabTestBooking = <PatientLabTestBooking>{};
  private _showThermalPrint = false;
  private _thermalPrintData: ThermalPrintData;
  private _bookingSaved = false;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private patientLabTestBookingService: PatientLabTestBookingService,
    private doctorManagementService: DoctorManagementService,
    private patientRegistrationService: PatientRegistrationService,
    private formBuilderService: HpmsFormBuilderService,
    private dateFieldHelperService: DateFieldHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private patientCardPrintHelperService: PatientCardPrintHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.labTestBooking);
  }

  ngOnInit() {
    this.appDateFieldConfig = this.dateFieldHelperService.dateControlConfig;
    this.appDateFieldConfig.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.appDateFieldConfig.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(5);
    this.createForm();
    this.loadDropDowns();
  }
  loadDropDowns() {
    forkJoin([this.doctorManagementService.getAll(), this.patientRegistrationService.getPatientList()]).subscribe(response => {
      this.allDoctors = response[0];
      this.allPatients = Extension.isValidObject(response[1]) ? response[1] : undefined;
      if (this.data?.bookingid > 0) {
        setTimeout(() => {
          this.editLabTestBookingForm();
        }, 300);
      }
    });
    this.bookingStatusList = this.patientLabTestBookingService.getLabBookingStatus();
  }
  editLabTestBookingForm() {
    this._bookingSaved = true;
    this.selectedDoctorValue = this.data?.doctortoconsult;
    this.selectedBookingValue = this.data?.bookingstatus ? this.data?.bookingstatus : 'confirmed';
    this.selectedPatientValue = this.data.patientid || -1;
    this.formGroup.controls['patientid'].setValue(this.selectedPatientValue);
    this.formGroup.controls['doctortoconsult'].setValue(this.selectedDoctorValue);
    this.formGroup.controls['bookingstatus'].setValue(this.selectedBookingValue);
    this.formGroup.controls['cubical'].setValue(this.data?.cubical);
    this.formGroup.controls['testfee'].setValue(this.data?.testfee);
    this.formGroup.controls['generalinstruction'].setValue(this.data.generalinstruction ? this.data.generalinstruction : '');
    this.selectedAppointmentDate = this.data.appointmentdate ? new Date(this.data.appointmentdate) : undefined;
    this.formGroup.controls['appointmentdate'].setValue(this.selectedAppointmentDate);
  }
  createForm() {
    this.formGroup = this.formBuilderService.getPatientLabTestBookingForm();
  }
  get isEditBooking() {
    return this.data?.bookingid > 0;
  }
  get hasData() {
    return this.allDoctors?.length > 0 && this.allPatients?.length > 0;
  }
  get showThermalPrint() {
    return this._showThermalPrint;
  }
  get thermalPrintData() {
    return this._thermalPrintData;
  }
  get patientName(): string {
    const patient = this.allPatients?.find(x => x?.value === this.selectedPatientValue);
    return this.data?.patientName || patient?.text;
  }

  get hasPatientToken(): boolean {
    return this.data?.bookingid > 0 || this._bookingSaved;
  }
  //Input for patient Intrim Bills
  get patientId(): number {
    return this.data?.patientid;
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.formGroup.controls['patientid'].setValue($event.value);
    }
  }
  appointmentDateChange($event) {
    this.selectedAppointmentDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['appointmentdate'].setValue($event);
    }
  }
  onSubmit(patientBooking: PatientLabTestBooking) {
    this._bookingSaved = false;
    if (this.data && this.data.bookingid > 0) {
      patientBooking.bookingid = this.data.bookingid;
    }
    if (!this.formGroup.valid || !this.validateDropDown()) {
      return;
    }
    this.patientLabTestBookingService.savePatient(patientBooking).subscribe(() => {
      this._bookingSaved = true;
      this.closeEdit.emit(true);
    });
  }

  onModalClose($event) {
    this._showThermalPrint = false;
  }
  printToken() {
    this._showThermalPrint = false;
    this.patientCardPrintHelperService
      .printPatientToken(
        this.patientName,
        '',
        this.dateFieldHelperService.formatDateValue(this.selectedAppointmentDate),
        this.selectedDoctorValue,
        this.formGroup.controls['testfee']?.value
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._showThermalPrint = true;
      });
  }
  private validateDropDown(): boolean {
    if (!this.formGroup.controls['doctortoconsult']?.value || this.formGroup.controls['doctortoconsult'].value === '-1') {
      this.formGroup.controls['doctortoconsult'].setErrors({ incorrect: true });
      return false;
    }
    if (!this.formGroup.controls['patientid']?.value || this.formGroup.controls['patientid'].value === '-1') {
      this.formGroup.controls['patientid'].setErrors({ incorrect: true });
      return false;
    }

    return true;
  }
}
