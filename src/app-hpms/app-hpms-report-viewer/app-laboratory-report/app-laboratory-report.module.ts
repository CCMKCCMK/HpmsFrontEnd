import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LaboratoryReportHomeComponent } from './laboratory-report-home/laboratory-report-home.component';
import { LaboratortPeriodicReportComponent } from './component/laboratort-periodic-report/laboratort-periodic-report.component';
import { MedicalTestReportComponent } from './component/medical-test-report/medical-test-report.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { ClarityModule } from '@clr/angular';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [LaboratoryReportHomeComponent, LaboratortPeriodicReportComponent, MedicalTestReportComponent],
  imports: [CommonModule, FormsModule, ClarityModule, CustomControlsModule]
})
export class AppLaboratoryReportModule {}
