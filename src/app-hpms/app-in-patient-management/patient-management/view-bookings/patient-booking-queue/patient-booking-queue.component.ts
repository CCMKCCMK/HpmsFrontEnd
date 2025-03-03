import { Component, OnDestroy, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { FeildHelperService } from '@shared/services/feild-helper.service';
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
  openModal = false;
  constructor(private bookingService: BookingService, private feildHelperService: FeildHelperService) {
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
    const defaultValue = this.feildHelperService.formatDateValue(new Date());
    this.selectedAppointmentDate = defaultValue;
    this.loadPatientBooking();
  }
  private loadPatientBooking() {
    this.allPatientDetails = [];
    this.bookingService.loadPatientList(QueryFilterAttribute.appointmentDate, this.selectedAppointmentDate).subscribe(bookingList => {
      const patientBookingList = Extension.isValidObject(bookingList)
        ? bookingList.filter(
            x =>
              x.bookingstatus?.toLowerCase() === AppointmentStatus.Confirmed.toLowerCase() ||
              x.bookingstatus?.toLowerCase() === AppointmentStatus.Inprogress.toLowerCase()
          )
        : [];
      this.allPatientDetails = patientBookingList;
    });
  }
  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
