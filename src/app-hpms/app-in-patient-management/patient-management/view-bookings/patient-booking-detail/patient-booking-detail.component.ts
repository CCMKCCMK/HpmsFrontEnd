import { Component, OnInit } from '@angular/core';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { PatientCardPrintHelperService } from '../../patient-registration/services/patient-card.service';
import { BookingService } from '../services/booking.service';
import { DischargeBillValidationService } from '../services/discharge-bill-validation.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QrCodeConfig, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PatientRegistrationService } from '../../patient-registration/services/patient-registration.service';

@Component({
  selector: 'hpms-patient-booking-detail',
  templateUrl: './patient-booking-detail.component.html',
  styleUrls: ['./patient-booking-detail.component.scss'],
  providers: [BookingService, PatientCardPrintHelperService, DischargeBillValidationService]
})
export class PatientBookingDetailComponent extends BaseFields implements OnInit {
  allPatientDetails: PatientBooking[] = [];
  editPatient: PatientBooking = <PatientBooking>{};
  private queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  private _thermalPrintData: ThermalPrintData;
  private _showThermalPrint: boolean;
  selectedAppointmentDate: string = '';
  constructor(
    private bookingService: BookingService,
    private patientRegistrationService: PatientRegistrationService,
    private fieldHelperService: FieldHelperService,
    private patientCardPrintHelperService: PatientCardPrintHelperService
  ) {
    super();
  }
  ngOnInit(): void {
    this.filterValue = this.fieldHelperService.formatDateValue(new Date('04/13/2023'));
    this.loadPatientBooking();
  }
  onPatientClick(item: PatientBooking) {
    this.editPatient = item;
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

  printToken() {
    if (!this.editPatient?.patientid) {
      return;
    }
    this._showThermalPrint = false;
    this.patientCardPrintHelperService
      .printPatientToken(
        this.editPatient?.patientName,
        this.editPatient?.patientToken,
        this.fieldHelperService.formatDateValue(this.editPatient?.appointmentdate),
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
      }
    });
  }
}
