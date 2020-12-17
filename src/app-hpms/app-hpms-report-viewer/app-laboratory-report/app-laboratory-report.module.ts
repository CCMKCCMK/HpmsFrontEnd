import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LaboratoryReportHomeComponent } from './laboratory-report-home/laboratory-report-home.component';
import { LaboratortPeriodicReportComponent } from './component/laboratort-periodic-report/laboratort-periodic-report.component';
import { MedicalTestReportComponent } from './component/medical-test-report/medical-test-report.component';
import { MedicalTestProfitLossReportComponent } from './component/medical-test-profit-loss-report/medical-test-profit-loss-report.component';



@NgModule({
  declarations: [LaboratoryReportHomeComponent, LaboratortPeriodicReportComponent, MedicalTestReportComponent, MedicalTestProfitLossReportComponent],
  imports: [
    CommonModule
  ]
})
export class AppLaboratoryReportModule { }
