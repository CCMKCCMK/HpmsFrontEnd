import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';

@Component({
  selector: 'hpms-booking-results',
  templateUrl: './booking-results.component.html',
  styleUrls: ['./booking-results.component.scss']
})
export class BookingResultsComponent implements OnInit {
  @Input() enableEditContextMenu: boolean;
  @Input()
  data: PatientBooking[] = [];
  @Input()
  columnConfig: GridColumns[] = [];
  @Input()
  contextMenuItems: GridContextMenu[];
  @Output()
  gridRowClick = new EventEmitter<any>();
  constructor() {}

  ngOnInit() {}
  onGridRowSelect($event) {
    this.gridRowClick.emit($event);
  }
  get hasGridData(): boolean {
    return this.columnConfig && this.columnConfig.length > 0 && this.data && this.data.length > 0;
  }
}
