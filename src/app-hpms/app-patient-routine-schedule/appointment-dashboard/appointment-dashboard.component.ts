import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../service/appointment.service';
import { Appointment } from '../model/appointment';
import { FeildHelperService } from '@shared/services/feild-helper.service';

@Component({
  selector: 'hpms-appointment-dashboard',
  templateUrl: './appointment-dashboard.component.html',
  styleUrls: ['./appointment-dashboard.component.scss']
})
export class AppointmentDashboardComponent implements OnInit {
  displayNewAppointment: boolean = false;
  private _gridData: Appointment[] = [];
  selectedDate: string | null = null;

  constructor(private appointmentService: AppointmentService, private fieldHelperService: FeildHelperService) {}

  ngOnInit(): void {
    this.selectedDate = this.fieldHelperService.formatDateValueToEst(new Date());
    this.loadAppointments();
    this.appointmentService.all().subscribe({
      next: data => {
        this.gridData = data;
      },
      error: error => {
        console.error('Error fetching appointments:', error);
      }
    });
  }
  newAppointmentClick() {
    this.displayNewAppointment = false;
    setTimeout(() => {
      this.displayNewAppointment = true;
    }, 500);
  }
  onModalClose() {
    this.displayNewAppointment = false;
  }
  onDateChange(date: string) {
    this.selectedDate = date;
    this.loadAppointments();
  }

  loadAppointments() {
    this.gridData = [];
    this.appointmentService.all(this.selectedDate).subscribe((data: Appointment[]) => {
      this.gridData = data;
    });
  }
  get isEmpty(): boolean {
    return this.gridData?.length === 0;
  }

  get gridData(): Appointment[] {
    return this._gridData;
  }
  set gridData(value: Appointment[]) {
    this._gridData = value;
  }
}
