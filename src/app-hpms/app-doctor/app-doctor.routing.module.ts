import { NgModule } from '@angular/core';
import { DoctorScheduleComponent } from './doctor-schedule/doctor-schedule.component';
import { DoctorHomeComponent } from './doctor-home/doctor-home.component';
import { RouterModule, Routes } from '@angular/router';
import { ManageDoctorsComponent } from './manage-doctors/manage-doctors.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: DoctorHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'doctorHome',
        pathMatch: 'full'
      },
      { path: 'doctorHome', component: DoctorHomeComponent },
      { path: 'doctorManagement', component: ManageDoctorsComponent },
      { path: 'doctorSchedule', component: DoctorScheduleComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppDoctorRoutingModule {}
