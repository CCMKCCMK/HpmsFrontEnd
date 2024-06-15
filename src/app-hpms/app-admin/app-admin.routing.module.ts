import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
import { AdminHomeComponent } from './admin-home.component';
import { PharmacyManagementComponent } from './pharmacy-management/pharmacy-management.component';
import { LaboratoryManagementComponent } from './laboratory-management/laboratory-management.component';
import { ConfigurationHomeComponent } from './app-configuration/configuration-home/configuration-home.component';
import { ViewDiseaseComponent } from './view-disease/view-disease.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: AdminHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'hospitalDetail',
        pathMatch: 'full'
      },
      { path: 'hospitalDetail', component: HospitalManagementComponent },
      { path: 'pharmacyDetail', component: PharmacyManagementComponent },
      { path: 'laboratoryDetail', component: LaboratoryManagementComponent },
      { path: 'diagnosis', component: ViewDiseaseComponent },
      {
        path: 'configSettings',
        component: ConfigurationHomeComponent
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppAdminRouteConfigModule {}
