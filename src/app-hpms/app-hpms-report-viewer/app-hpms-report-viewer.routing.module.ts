import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LaboratoryReportHomeComponent } from './app-laboratory-report/laboratory-report-home/laboratory-report-home.component';
import { PatientReportHomeComponent } from './app-patient-report/patient-report-home/patient-report-home.component';
import { PharmacyReportHomeComponent } from './app-pharmacy-report/pharmacy-report-home/pharmacy-report-home.component';
import { ReportViewerHomeComponent } from './report-viewer-home/report-viewer-home.component';

export const ReportviewerRouting: Routes = [
  {
    path: '',
    component: ReportViewerHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'patientReport',
        pathMatch: 'full'
      },
      { path: 'pharmacyReport', component: PharmacyReportHomeComponent },
      { path: 'laboratoryReport', component: LaboratoryReportHomeComponent },
      { path: 'patientReport', component: PatientReportHomeComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(ReportviewerRouting)],
  exports: [RouterModule]
})
export class AppHpmsReportViewerRoutingModule {}
