import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HospitalReportDesignerMasterService } from 'app-hpms/app-reports-designer/services/hospital-report-designer-master.service';
import { HospitalReportDesignerMaster } from 'app-hpms/app-reports-designer/models/hospital-report-designer-master.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';

@Component({
  selector: 'hpms-hospital-report-designer-master-browser',
  templateUrl: './hospital-report-designer-master-browser.component.html',
  styleUrls: ['./hospital-report-designer-master-browser.component.scss']
})
export class HospitalReportDesignerMasterBrowserComponent implements OnInit {
  @Input() set openMasterReport(Value: boolean) {
    this.opened = Value;
  }
  @Output() reportChange = new EventEmitter<HospitalReportDesignerMaster>();
  allDatas: HospitalReportDesignerMaster[] = [];
  opened = false;
  optionKeys: AppSelectOptionKeys = { valueField: 'reportid', textField: 'reportName' };
  constructor(private hospitalReportDesignerMasterService: HospitalReportDesignerMasterService) {}
  ngOnInit() {
    this.hospitalReportDesignerMasterService.all().subscribe(respose => {
      this.allDatas = respose;
    });
  }
  OnSelectedItemChange($event) {
    this.reportChange.emit($event);
    this.close();
  }
  close() {
    this.opened = false;
  }
}
