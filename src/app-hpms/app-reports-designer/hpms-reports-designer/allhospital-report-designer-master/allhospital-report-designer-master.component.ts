import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { HospitalReportDesignerMaster } from 'app-hpms/app-reports-designer/models/hospital-report-designer-master.model';
import { HospitalReportDesignerMasterService } from 'app-hpms/app-reports-designer/services/hospital-report-designer-master.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { SearchListReportMaster } from 'app-hpms/constants/query-filter.constant';

@Component({
  selector: 'hpms-allhospital-report-designer-master',
  templateUrl: './allhospital-report-designer-master.component.html',
  styleUrls: ['./allhospital-report-designer-master.component.scss']
})
export class AllhospitalReportDesignerMasterComponent extends BaseFields implements OnInit {
  allDatas: HospitalReportDesignerMaster[] = [];
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.none;
  @Output() selectedRowClick = new EventEmitter();
  constructor(private hospitalReportDesignerMasterService: HospitalReportDesignerMasterService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadGridData();
    this.loadFilters();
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
    this.hospitalReportDesignerMasterService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGridData() {
    this.hospitalReportDesignerMasterService.all(this.queryFilterAttribute, this.filterValue).subscribe(response => {
      this.allDatas = response;
    });
  }
  private loadFilters() {
    this.searchList = SearchListReportMaster;
  }
}
