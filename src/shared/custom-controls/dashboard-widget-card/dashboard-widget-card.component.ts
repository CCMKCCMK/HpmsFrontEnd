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
  private _source: any[];
  private _tempSource: any[];
  private isFilterCall = false;
  get source(): any[] {
    return this._source;
  }
  get itemCount(): number {
    return this.source?.length;
  }
  ngOnInit(): void {
    this.isFilterCall = false;
  }
  filterList($event) {
    this.isFilterCall = true;
    if ($event?.target.value?.length > 2) {
      const filterItems = this._tempSource?.filter(x => x?.toLowerCase()?.indexOf($event?.target?.value) > -1);
      this._source = filterItems?.length > 0 ? filterItems : [];
      return;
    }
    this._source = this._tempSource;
  }
}
