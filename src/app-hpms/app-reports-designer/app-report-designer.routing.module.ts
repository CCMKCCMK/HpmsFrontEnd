import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HpmsReportsDesignerComponent } from './hpms-reports-designer/hpms-reports-designer.component';
import { HospitalReportDesignerMasterComponent } from './hpms-reports-designer/hospital-report-designer-master/hospital-report-designer-master.component';
import { HospitalReportDesignerDetailsComponent } from './hpms-reports-designer/hospital-report-designer-details/hospital-report-designer-details.component';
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
      { path: 'reportDesignerMaster', component: HospitalReportDesignerMasterComponent },
      { path: 'reportDesignerDetails', component: HospitalReportDesignerDetailsComponent },
      {
        path: 'textEditorReport',
        loadChildren: () => import('./app-text-editor-report/app-text-editor-report.module').then(m => m.AppTextEditorReportModule)
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalReportDesignerRouting)],
  exports: [RouterModule]
})
export class AppReportDesignerRoutingModule {}
