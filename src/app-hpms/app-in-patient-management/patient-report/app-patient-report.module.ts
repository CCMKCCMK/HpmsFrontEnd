import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientPeriodicReportComponent } from './component/patient-periodic-report/patient-periodic-report.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { PatientReportByFilterComponent } from './component/patient-report-by-filter/patient-report-by-filter.component';
import { FormsModule } from '@angular/forms';
import { AppPatientBillModule } from 'app-hpms/app-patient-bill/app-patient-bill.module';

@NgModule({
  declarations: [PatientPeriodicReportComponent, PatientReportByFilterComponent],
  imports: [CommonModule, FormsModule, CustomControlsModule, AppPatientBillModule]
})
export class AppPatientReportModule {}
