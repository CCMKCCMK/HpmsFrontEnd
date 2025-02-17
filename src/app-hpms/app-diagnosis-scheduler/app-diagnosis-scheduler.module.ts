import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DiagnosisScheduleComponent } from './diagnosis-schedule/diagnosis-schedule.component';
import { DiagnosisScheduleChargesComponent } from './diagnosis-schedule-charges/diagnosis-schedule-charges.component';
import { DiagnosisScheduleDetailsComponent } from './diagnosis-schedule-details/diagnosis-schedule-details.component';
import { DiagnosisSchedulePaymentsComponent } from './diagnosis-schedule-payments/diagnosis-schedule-payments.component';
import { EditDiagnosisScheduleComponent } from './diagnosis-schedule/edit-diagnosis-schedule/edit-diagnosis-schedule.component';
import { EditDiagnosisScheduleChargesComponent } from './diagnosis-schedule-charges/edit-diagnosis-schedule-charges/edit-diagnosis-schedule-charges.component';
import { EditDiagnosisScheduleDetailsComponent } from './diagnosis-schedule-details/edit-diagnosis-schedule-details/edit-diagnosis-schedule-details.component';
import { EditDiagnosisSchedulePaymentsComponent } from './diagnosis-schedule-payments/edit-diagnosis-schedule-payments/edit-diagnosis-schedule-payments.component';
import { AppDiagnosisSchedulerRoutingModule } from './app-diagnosis-scheduler.routing.module';

@NgModule({
  declarations: [
    DiagnosisScheduleComponent,
    DiagnosisScheduleChargesComponent,
    DiagnosisScheduleDetailsComponent,
    DiagnosisSchedulePaymentsComponent,
    EditDiagnosisScheduleComponent,
    EditDiagnosisScheduleChargesComponent,
    EditDiagnosisScheduleDetailsComponent,
    EditDiagnosisSchedulePaymentsComponent
  ],
  imports: [CommonModule, AppDiagnosisSchedulerRoutingModule]
})
export class AppDiagnosisSchedulerModule {}
