import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
import { AdminHomeComponent } from './admin-home.component';
import { PharmacyManagementComponent } from './pharmacy-management/pharmacy-management.component';
import { PrescriptionManagementComponent } from './prescription-management/prescription-management.component';
import { AdminComponent } from './admin/admin.component';
import { LaboratoryManagementComponent } from './laboratory-management/laboratory-management.component';
import { VendorManagementComponent } from './vendor-management/vendor-management.component';
import { ConfigurationHomeComponent } from './app-configuration/configuration-home/configuration-home.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: AdminHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'adminHome',
        pathMatch: 'full'
      },
      { path: 'adminHome', component: AdminComponent },
      { path: 'hospitalDetail', component: HospitalManagementComponent },
      { path: 'pharmacyDetail', component: PharmacyManagementComponent },
      { path: 'laboratoryDetail', component: LaboratoryManagementComponent },
      { path: 'prescriptionManagement', component: PrescriptionManagementComponent },
      { path: 'vendorManagement', component: VendorManagementComponent },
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
