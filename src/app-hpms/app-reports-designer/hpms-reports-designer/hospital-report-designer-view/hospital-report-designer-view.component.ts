import { Component, Input } from '@angular/core';
import { ReportDesignerConstant } from 'app-hpms/app-reports-designer/constants/report-designer-constants';

@Component({
  selector: 'hpms-hospital-report-designer-view',
  templateUrl: './hospital-report-designer-view.component.html',
  styleUrls: ['./hospital-report-designer-view.component.scss']
})
export class HospitalReportDesignerViewComponent {
  reportFormSubmission: Object;
  reportFormData: Object;
  @Input() reportName: string;
  @Input() set viewReportFormSubmission(value: Object) {
    this.reportFormSubmission = value;
  }
  @Input() set formData(value: any) {
    this.reportFormData = value;
  }
  afterPrint() {}
  formBuilderOptions = ReportDesignerConstant.disableToolBar;
}
