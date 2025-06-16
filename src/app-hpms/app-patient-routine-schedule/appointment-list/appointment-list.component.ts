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
    this.filteredGridData = [...value];
  }
  @Output() reschedule = new EventEmitter<Appointment>();
  @Output() delete = new EventEmitter<Appointment>();
  filteredGridData: any[] = []; // Data after filtering
  searchTerm: string = '';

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
  onSearchInputKeyup(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input?.value || '';
    this.applySearchFilter();
  }

  applySearchFilter() {
    if (!this.searchTerm) {
      this.filteredGridData = [...this.gridData];
      return;
    }
    const term = this.searchTerm.toLowerCase();
    this.filteredGridData = this.gridData.filter(item =>
      Object.values(item).some(val => val && val.toString().toLowerCase().includes(term))
    );
  }
}
