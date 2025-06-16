import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Appointment } from '../model/appointment';

@Component({
  selector: 'hpms-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.scss']
})
export class AppointmentListComponent implements OnInit {
  @Input() set gridData(value: Appointment[]) {
    this._gridData = value;
  }
  @Output() reschedule = new EventEmitter<Appointment>();
  @Output() delete = new EventEmitter<Appointment>();

  private _gridData: Appointment[] = [];
  get gridData(): Appointment[] {
    return this._gridData;
  }
  constructor() {}

  ngOnInit(): void {}
  onReschedule(appointment: Appointment) {
    this.reschedule.emit(appointment);
  }

  onDelete(appointment: Appointment) {
    this.delete.emit(appointment);
  }
}
