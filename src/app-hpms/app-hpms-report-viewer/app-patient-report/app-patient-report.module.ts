import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientPeriodicReportComponent } from './component/patient-periodic-report/patient-periodic-report.component';
import { PatientReportHomeComponent } from './patient-report-home/patient-report-home.component';
import { ClarityModule } from '@clr/angular';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { PatientReportByFilterComponent } from './component/patient-report-by-filter/patient-report-by-filter.component';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [PatientPeriodicReportComponent, PatientReportHomeComponent, PatientReportByFilterComponent],
  imports: [CommonModule, FormsModule, ClarityModule, CustomControlsModule, TranslateModule]
})
export class AppPatientReportModule {}
