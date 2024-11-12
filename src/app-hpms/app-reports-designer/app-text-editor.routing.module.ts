import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HpmsReportsDesignerComponent } from './hpms-reports-designer/hpms-reports-designer.component';
import { TextEditorReportListComponent } from './text-editor-report-list/text-editor-report-list.component';
import { TextEditorReportTemplateComponent } from './text-editor-report-template/text-editor-report-template.component';
import { TextEditorReportComponent } from './text-editor-report-list/text-editor-report/text-editor-report.component';
export const HospitalReportDesignerRouting: Routes = [
  {
    path: '',
    component: HpmsReportsDesignerComponent,

    children: [
      {
        path: '',
        redirectTo: 'textEditorReportTemplate',
        pathMatch: 'full'
      },
      {
        path: 'textEditorReportTemplate',
        component: TextEditorReportTemplateComponent
      },
      {
        path: 'textEditorReport/:id',
        component: TextEditorReportComponent
      },
      {
        path: 'textEditorReport',
        component: TextEditorReportListComponent
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalReportDesignerRouting)],
  exports: [RouterModule]
})
export class AppReportDesignerRoutingModule {}
