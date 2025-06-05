import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppointmentDashboardComponent } from './appointment-dashboard/appointment-dashboard.component';
import { AllAppointmentsComponent } from './all-appointments/all-appointments.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'schedulerDashboard',
    pathMatch: 'full'
  },
  {
    path: 'schedulerDashboard',
    component: AppointmentDashboardComponent
  },
  {
    path: 'appointments',
    component: AllAppointmentsComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppPatientRoutineScheduleRoutingModule {}
