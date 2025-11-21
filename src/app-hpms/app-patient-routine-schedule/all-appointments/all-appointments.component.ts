import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../service/appointment.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseAppointmentComponent } from '../base-appointment.component';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Component({
  selector: 'hpms-all-appointments',
  templateUrl: './all-appointments.component.html',
  styleUrls: ['./all-appointments.component.scss']
})
export class AllAppointmentsComponent extends BaseAppointmentComponent implements OnInit {
  constructor(
    appointmentService: AppointmentService,
    confirmDialogService: ConfirmDialogService,
    dateFieldHelperService: DateFieldHelperService
  ) {
    super(appointmentService, confirmDialogService, dateFieldHelperService);
  }
  ngOnInit(): void {
    this.loadAppointments();
  }
  filterAppointments(status: string) {
    if (!status) {
      this.filteredGridData = [...this.gridData];
      return;
    }
    this.filteredGridData = this.gridData.filter(appointment => appointment.appointmentStatus === status);
  }
}
