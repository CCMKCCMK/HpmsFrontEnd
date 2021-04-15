import { Component, OnDestroy, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BookingService } from '../services/booking.service';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { AppointmentStatus, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { Extension } from '@shared/extensions/extension';
import { environment } from '@environments/environment';
@Component({
  selector: 'hpms-patient-booking-queue',
  templateUrl: './patient-booking-queue.component.html',
  styleUrls: ['./patient-booking-queue.component.scss'],
  providers: [BookingService]
})
export class PatientBookingQueueComponent extends BaseFields implements OnInit, OnDestroy {
  allPatientDetails: PatientBooking[] = [];
  selectedAppointmentDate: string = '';
  interval: any;
  constructor(private bookingService: BookingService, private fieldHelperService: FieldHelperService) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.interval = setInterval(() => {
      this.loadPatientBooking();
    }, environment.bookingRefreshInterval);
  }
  private loadDefaults() {
    const defaultValue = this.fieldHelperService.formatDateValue(new Date());
    this.selectedAppointmentDate = defaultValue;
    this.defineGridConfig();
    this.loadPatientBooking();
  }
  loadPatientBooking() {
    this.allPatientDetails = [];
    this.bookingService.loadPatientList(QueryFilterAttribute.appointmentDate, this.selectedAppointmentDate).subscribe(bookingList => {
      const patientBookingList = Extension.isValidObject(bookingList)
        ? bookingList.filter(x => x.bookingstatus === AppointmentStatus.Confirmed)
        : [];
      this.allPatientDetails = patientBookingList;
    });
  }
  private defineGridConfig() {
    this.bookingService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
