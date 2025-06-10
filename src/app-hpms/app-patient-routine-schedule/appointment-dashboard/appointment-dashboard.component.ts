import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-appointment-dashboard',
  templateUrl: './appointment-dashboard.component.html',
  styleUrls: ['./appointment-dashboard.component.scss']
})
export class AppointmentDashboardComponent implements OnInit {
  displayNewAppointment: boolean = false;
  constructor() {}

  ngOnInit(): void {}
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
