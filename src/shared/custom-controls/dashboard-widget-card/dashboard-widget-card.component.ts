import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-dashboard-widget-card',
  templateUrl: './dashboard-widget-card.component.html',
  styleUrls: ['./dashboard-widget-card.component.scss']
})
export class DashboardWidgetCardComponent implements OnInit {
  @Input() title: string;
  @Input() set source(value: any[]) {
    if (!this.isFilterCall) {
      this._source = value;
      this._tempSource = value;
    }
  }
  @Input() set isTable(tableValue: boolean) {
    this._isTable = tableValue;
  }
  @Input() set column(tableColumnValue: any) {
    this._column = tableColumnValue;
  }
  @Input() set dataSource(dataSource: any) {
    this._dataSource = dataSource;
  }
  private _source: any[];
  private _tempSource: any[];
  private isFilterCall = false;
  private _isTable!: boolean;
  private _column: any;
  private _dataSource: any;
  get source(): any[] {
    return this._source;
  }
  get itemCount(): number {
    return this.source?.length;
  }
  ngOnInit(): void {
    this.isFilterCall = false;
  }
  get isTable(): boolean {
    return this._isTable;
  }
  get column(): any {
    return this._column || [];
  }
  get dataSource(): any {
    return this._dataSource || [];
  }
  filterList($event: any) {
    this.isFilterCall = true;
    if ($event?.target.value?.length > 2) {
      const filterItems = this._tempSource?.filter(x => x?.toLowerCase()?.indexOf($event?.target?.value) > -1);
      this._source = filterItems?.length > 0 ? filterItems : [];
      return;
    }
    this._source = this._tempSource;
  }
}
