import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../service/appointment.service';
import { Appointment } from '../model/appointment';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { BaseAppointmentComponent } from '../base-appointment.component';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { BookingStatus } from '@shared/constants/booking-status.enum';

@Component({
  selector: 'hpms-appointment-dashboard',
  templateUrl: './appointment-dashboard.component.html',
  styleUrls: ['./appointment-dashboard.component.scss']
})
export class AppointmentDashboardComponent extends BaseAppointmentComponent implements OnInit {
  constructor(
    appointmentService: AppointmentService,
    confirmDialogService: ConfirmDialogService,
    dateFieldHelperService: DateFieldHelperService
  ) {
    super(appointmentService, confirmDialogService, dateFieldHelperService);
  }

  ngOnInit(): void {
    this.selectedDate = this.dateFieldHelperService.formatDateValueToEst(new Date());
    this.loadAppointments();
  }
  newAppointmentClick() {
    this.appointmentData = <Appointment>{};
    this.displayNewAppointment = false;
    setTimeout(() => {
      this.displayNewAppointment = true;
    }, 500);
  }
  onModalClose() {
    this.displayNewAppointment = false;
    this.loadAppointments();
  }
  onDateChange(date: string) {
    this.selectedDate = date;
    this.loadAppointments();
  }

  onReschedule(appointment: Appointment) {
    this.appointmentData = appointment;
    this.displayNewAppointment = false;
    setTimeout(() => {
      this.displayNewAppointment = true;
    }, 500);
  }
  onDelete(appointment: Appointment) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.appointmentService.delete(appointment?.id))
      )
      .subscribe(() => this.loadAppointments());
  }
  loadAppointments() {
    this.gridData = [];
    this.appointmentService.all(this.selectedDate).subscribe((data: Appointment[]) => {
      this.gridData = data;
    });
  }

  get appointmentData(): Appointment {
    return this.data;
  }
  set appointmentData(value: Appointment) {
    this.data = value;
  }
  get isEmpty(): boolean {
    return this.gridData?.length === 0;
  }
  get upcomingAppt(): string {
    const upcoming = this.gridData?.filter(
      x => new Date(this.dateFieldHelperService.formatDateValueToEst(x.date)) > new Date(this.selectedDate)
    )?.length;
    return upcoming.toString();
  }

  get confirmedAppt(): string {
    const confirmed = this.gridData?.filter(x => x.appointmentStatus === BookingStatus.Confirmed)?.length;
    return confirmed.toString();
  }
  get completedAppt(): string {
    const completed = this.gridData?.filter(x => x.appointmentStatus === BookingStatus.Completed)?.length;
    return completed.toString();
  }
}
