import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManageDoctorsComponent } from './manage-doctors/manage-doctors.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: ManageDoctorsComponent,
    children: [
      {
        path: '',
        redirectTo: 'doctorHome',
        pathMatch: 'full'
      },
      { path: 'doctorHome', component: ManageDoctorsComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppDoctorRoutingModule {}
