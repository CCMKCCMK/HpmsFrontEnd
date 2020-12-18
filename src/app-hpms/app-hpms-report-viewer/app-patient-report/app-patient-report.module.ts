import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientReportbydiagnosisComponent } from './component/patient-reportbydiagnosis/patient-reportbydiagnosis.component';
import { PatientPeriodicReportComponent } from './component/patient-periodic-report/patient-periodic-report.component';
import { PatientReportByIdNameComponent } from './component/patient-report-by-id-name/patient-report-by-id-name.component';
import { PatientReportByConsultingDoctorComponent } from './component/patient-report-by-consulting-doctor/patient-report-by-consulting-doctor.component';
import { PatientReportHomeComponent } from './patient-report-home/patient-report-home.component';
import { ClarityModule } from '@clr/angular';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';

@NgModule({
  declarations: [
    PatientReportbydiagnosisComponent,
    PatientPeriodicReportComponent,
    PatientReportByIdNameComponent,
    PatientReportByConsultingDoctorComponent,
    PatientReportHomeComponent
  ],
  imports: [CommonModule, CustomControlsModule, ClarityModule]
})
export class AppPatientReportModule {}
