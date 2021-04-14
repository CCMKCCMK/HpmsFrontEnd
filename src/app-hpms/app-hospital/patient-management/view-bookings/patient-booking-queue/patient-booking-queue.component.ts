import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BookingService } from '../services/booking.service';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { PatientBookinQueueService } from '../services/patient-booking-queue.service';
import { filter } from 'rxjs/operators';
import { AppointmentStatus } from 'app-hpms/constants/App.Enums';
@Component({
  selector: 'hpms-patient-booking-queue',
  templateUrl: './patient-booking-queue.component.html',
  styleUrls: ['./patient-booking-queue.component.scss'],
  providers: [BookingService, PatientBookinQueueService]
})
export class PatientBookingQueueComponent extends BaseFields implements OnInit {
  allPatientDetails: PatientBooking[] = [];
  selectedAppointmentDate: string = '';
  constructor(
    private bookingService: BookingService,
    private fieldHelperService: FieldHelperService,
    private patientBookinQueueService: PatientBookinQueueService
  ) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
  }
  private loadDefaults() {
    const defaultValue = this.fieldHelperService.formatDateValue(new Date());
    this.selectedAppointmentDate = defaultValue;
    this.defineGridConfig();
    this.loadPatientBooking();
  }
  loadPatientBooking() {
    this.allPatientDetails = [];
    this.patientBookinQueueService
      .refreshBooking$()
      .pipe(filter(data => data))
      .subscribe(() => {
        const patientBookingList = this.patientBookinQueueService.patientBookingList;
        this.allPatientDetails =
          patientBookingList &&
          patientBookingList.filter(
            x =>
              x.bookingstatus === AppointmentStatus.Confirmed &&
              this.fieldHelperService.formatDateValue(x.appointmentdate) === this.selectedAppointmentDate
          );
      });
  }
  private defineGridConfig() {
    this.bookingService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
