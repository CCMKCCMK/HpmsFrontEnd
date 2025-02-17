import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DiagnosisScheduleChargesComponent } from './diagnosis-schedule-charges/diagnosis-schedule-charges.component';
import { DiagnosisScheduleComponent } from './diagnosis-schedule/diagnosis-schedule.component';
import { DiagnosisScheduleDetailsComponent } from './diagnosis-schedule-details/diagnosis-schedule-details.component';
import { DiagnosisSchedulePaymentsComponent } from './diagnosis-schedule-payments/diagnosis-schedule-payments.component';

export const DiagnosisSchedulerRouting: Routes = [
  {
    path: '',
    redirectTo: 'diagnosisSchedule',
    pathMatch: 'full'
  },
  {
    path: 'diagnosisSchedule',
    component: DiagnosisScheduleComponent
  },
  {
    path: 'scheduleCharges',
    component: DiagnosisScheduleChargesComponent
  },
  {
    path: 'scheduleDetails',
    component: DiagnosisScheduleDetailsComponent
  },
  {
    path: 'transactions',
    component: DiagnosisSchedulePaymentsComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(DiagnosisSchedulerRouting)],
  exports: [RouterModule]
})
export class AppDiagnosisSchedulerRoutingModule {}
