import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../service/appointment.service';
import { Appointment } from '../model/appointment';
import { FeildHelperService } from '@shared/services/feild-helper.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';

@Component({
  selector: 'hpms-appointment-dashboard',
  templateUrl: './appointment-dashboard.component.html',
  styleUrls: ['./appointment-dashboard.component.scss']
})
export class AppointmentDashboardComponent implements OnInit {
  private _displayNewAppointment: boolean = false;

  private _gridData: Appointment[] = [];
  private data: Appointment;
  selectedDate: string | null = null;

  constructor(
    private appointmentService: AppointmentService,
    private fieldHelperService: FeildHelperService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  ngOnInit(): void {
    this.selectedDate = this.fieldHelperService.formatDateValueToEst(new Date());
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

  get displayNewAppointment(): boolean {
    return this._displayNewAppointment;
  }
  set displayNewAppointment(value: boolean) {
    this._displayNewAppointment = value;
  }
  get gridData(): Appointment[] {
    return this._gridData;
  }
  set gridData(value: Appointment[]) {
    this._gridData = value;
  }
}
