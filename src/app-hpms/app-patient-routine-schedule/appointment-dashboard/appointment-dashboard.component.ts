import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../service/appointment.service';
import { Appointment } from '../model/appointment';

@Component({
  selector: 'hpms-appointment-dashboard',
  templateUrl: './appointment-dashboard.component.html',
  styleUrls: ['./appointment-dashboard.component.scss']
})
export class AppointmentDashboardComponent implements OnInit {
  displayNewAppointment: boolean = false;
  gridData: Appointment[] = [];
  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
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
}
