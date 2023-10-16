import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HpmsReportsDesignerComponent } from './hpms-reports-designer/hpms-reports-designer.component';
import { TextEditorReportHomeComponent } from './text-editor-report-home/text-editor-report-home.component';
export const HospitalReportDesignerRouting: Routes = [
  {
    path: '',
    component: HpmsReportsDesignerComponent,

    children: [
      {
        path: '',
        redirectTo: 'reportDesignerMaster',
        pathMatch: 'full'
      },
      {
        path: 'textEditorReport',
        component: TextEditorReportHomeComponent
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalReportDesignerRouting)],
  exports: [RouterModule]
})
export class AppReportDesignerRoutingModule {}
