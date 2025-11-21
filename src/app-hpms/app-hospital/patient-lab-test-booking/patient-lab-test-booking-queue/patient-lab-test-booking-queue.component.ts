import { Component, OnDestroy, OnInit } from '@angular/core';
import { environment } from '@environments/environment';
import { Extension } from '@shared/extensions/extension';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { AppointmentStatus, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientLabTestBooking } from '../model/patient-lab-test-booking.model';
import { PatientLabTestBookingService } from '../services/patient-lab-test-booking.service';

@Component({
  selector: 'hpms-patient-lab-test-booking-queue',
  templateUrl: './patient-lab-test-booking-queue.component.html',
  styleUrls: ['./patient-lab-test-booking-queue.component.scss'],
  providers: [PatientLabTestBookingService]
})
export class PatientLabTestBookingQueueComponent extends BaseFields implements OnInit, OnDestroy {
  allPatientDetails: PatientLabTestBooking[] = [];
  selectedAppointmentDate: string = '';
  interval: any;
  openModal = false;
  constructor(private bookingService: PatientLabTestBookingService, private dateFieldHelperService: DateFieldHelperService) {
    super();
  }

  ngOnInit() {
    if (!this.openModal) {
      return;
    }
    this.loadDefaults();
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.interval = setInterval(() => {
      this.loadPatientBooking();
    }, environment.bookingRefreshInterval);
  }

  openCloseModal($openModal) {
    this.openModal = $openModal;
    if ($openModal) {
      this.ngOnInit();
    }
  }
  private loadDefaults() {
    const defaultValue = this.dateFieldHelperService.formatDateValue(new Date());
    this.selectedAppointmentDate = defaultValue;
    this.loadPatientBooking();
  }
  loadPatientBooking() {
    this.allPatientDetails = [];
    this.bookingService.loadPatientList(QueryFilterAttribute.appointmentDate, this.selectedAppointmentDate).subscribe(bookingList => {
      const patientBookingList = Extension.isValidObject(bookingList)
        ? bookingList.filter(x => x.bookingstatus?.toLowerCase() === AppointmentStatus.Confirmed)
        : [];
      this.allPatientDetails = patientBookingList;
    });
  }
  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
