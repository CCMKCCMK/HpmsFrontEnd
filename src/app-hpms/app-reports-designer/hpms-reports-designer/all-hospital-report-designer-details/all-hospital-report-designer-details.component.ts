import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HospitalReportDesignerDetails } from 'app-hpms/app-reports-designer/models/hospital-report-designer-details.model';
import { HospitalReportDesignerDetailsService } from 'app-hpms/app-reports-designer/services/hospital-report-designer-details.service';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { SearchListReportDetails } from 'app-hpms/constants/query-filter.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-all-hospital-report-designer-details',
  templateUrl: './all-hospital-report-designer-details.component.html',
  styleUrls: ['./all-hospital-report-designer-details.component.scss']
})
export class AllHospitalReportDesignerDetailsComponent extends BaseFields implements OnInit {
  allDatas: HospitalReportDesignerDetails[] = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.none;
  contextMenuItems = [];

  @Output() selectedRowClick = new EventEmitter();
  constructor(
    private hospitalReportDesignerDetailsService: HospitalReportDesignerDetailsService,
    private hpmsContextMenuService: HpmsContextMenuService
  ) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadGridData();
    this.loadFilters();
    this.contextMenuItems = this.hpmsContextMenuService.HospitalReportDesignerDetails;
  }
  onGridRowSelect($event) {
    if (!$event.action) {
      return;
    }
    this.selectedRowClick.emit($event);
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadGridData();
  }
  private defineGridConfig() {
    this.hospitalReportDesignerDetailsService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGridData() {
    this.hospitalReportDesignerDetailsService.all(this.queryFilterAttribute, this.filterValue).subscribe(response => {
      this.allDatas = response;
    });
  }
  private loadFilters() {
    this.searchList = SearchListReportDetails;
  }
}
