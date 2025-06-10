import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-all-appointments',
  templateUrl: './all-appointments.component.html',
  styleUrls: ['./all-appointments.component.scss']
})
export class AllAppointmentsComponent implements OnInit {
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
