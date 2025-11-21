import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { PatientCardPrintHelperService } from '../../patient-registration/services/patient-card.service';
import { BookingService } from '../services/booking.service';
import { DischargeBillValidationService } from '../services/discharge-bill-validation.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { AppointmentStatus, QrCodeConfig, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PatientRegistrationService } from '../../patient-registration/services/patient-registration.service';

@Component({
  selector: 'hpms-patient-booking-detail',
  templateUrl: './patient-booking-detail.component.html',
  styleUrls: ['./patient-booking-detail.component.scss'],
  providers: [PatientCardPrintHelperService, DischargeBillValidationService]
})
export class PatientBookingDetailComponent extends BaseFields implements OnInit {
  @Output() onPatientListLoad = new EventEmitter<PatientBooking[]>();
  allPatientDetails: PatientBooking[] = [];
  editPatient: PatientBooking = <PatientBooking>{};
  private queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  private _thermalPrintData: ThermalPrintData;
  private _showThermalPrint: boolean;
  private _displayUpdateBooking: boolean;
  bookingStatusList: string[] = [];
  selectedAppointmentDate: string = '';
  selectedBookingStatusValue: string = AppointmentStatus.Confirmed;
  constructor(
    private bookingService: BookingService,
    private patientRegistrationService: PatientRegistrationService,
    private dateFieldHelperService: DateFieldHelperService,
    private patientCardPrintHelperService: PatientCardPrintHelperService
  ) {
    super();
  }
  ngOnInit(): void {
    this.bookingStatusList = this.bookingService.getBookingStatus(false);
    this.filterValue = this.dateFieldHelperService.formatDateValue(new Date());
    this.loadPatientBooking();
  }
  onPatientClick(item: PatientBooking) {
    this.editPatient = item;
  }
  openBookingStatus() {
    this._displayUpdateBooking = true;
  }
  onModalClose($event) {
    this._displayUpdateBooking = false;
  }
  updatePatientBooking() {
    this.bookingService.saveAppointment(this.editPatient).subscribe(() => {
      this.editPatient.bookingstatus = this.selectedBookingStatusValue;
      this._displayUpdateBooking = false;
    });
  }
  dateFilterChange($event) {
    this.filterValue = this.dateFieldHelperService.formatDateValueToEst($event, 'MM-DD-yyyy');
    this.loadPatientBooking();
  }
  get hasBooingList(): boolean {
    return this.allPatientDetails?.length > 0;
  }
  get isPatientSelected() {
    return this.editPatient?.bookingid > 0 && this.editPatient?.patientid > 0;
  }
  get booKingDateValue() {
    return this.queryFilterAttribute === QueryFilterAttribute.appointmentDate ? this.filterValue : '';
  }
  get showThermalPrint(): boolean {
    return this._showThermalPrint;
  }

  get qrCodeContent() {
    if (!this.editPatient?.patientid) {
      return '';
    }
    const patientId = this.editPatient?.patientid;
    const qrContentArray = [QrCodeConfig.qrCodePatientPrefix];
    for (let index = 0; index < QrCodeConfig.dataOccurance; index++) {
      qrContentArray.push(patientId);
    }
    const qrValue = qrContentArray.join(',');
    return qrValue;
  }

  downloadQrCode() {
    if (!this.editPatient?.patientid) {
      return;
    }
    this.patientRegistrationService.get(this.editPatient?.patientid).subscribe(data => {
      this.patientCardPrintHelperService.printSingleCard(data, PrintAction.download);
    });
  }
  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }

  get displayUpdateBooking(): boolean {
    return this._displayUpdateBooking;
  }
  printToken() {
    if (!this.editPatient?.patientid) {
      return;
    }
    this._showThermalPrint = false;
    this.patientCardPrintHelperService
      .printPatientToken(
        this.editPatient?.patientName,
        this.editPatient?.patientToken,
        this.dateFieldHelperService.formatDateValue(this.editPatient?.appointmentdate),
        this.editPatient?.doctortoconsult,
        this.editPatient?.consultingfee
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._showThermalPrint = true;
      });
  }

  private loadPatientBooking() {
    this.allPatientDetails = [];
    if (!this.filterValue) {
      return;
    }
    this.bookingService.loadPatientList(this.queryFilterAttribute, this.filterValue, false).subscribe(response => {
      if (response) {
        this.allPatientDetails = response as PatientBooking[];
        this.editPatient = this.allPatientDetails[0];
        this.onPatientListLoad.emit(this.allPatientDetails);
      }
    });
  }
}
