import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
import { PharmacyManagementComponent } from './pharmacy-management/pharmacy-management.component';
import { LaboratoryManagementComponent } from './laboratory-management/laboratory-management.component';
import { ConfigurationHomeComponent } from './app-configuration/configuration-home/configuration-home.component';
import { ViewDiseaseComponent } from './view-disease/view-disease.component';
import { PrescriptionDataComponent } from './prescription-data/prescription-data.component';
import { PurchaseDataComponent } from './purchase-data/purchase-data.component';
import { ViewBillEntityTypeConfigComponent } from 'app-hpms/app-billing/view-bill-entity-type-config/view-bill-entity-type-config.component';

export const routeConfig: Routes = [
  {
    path: '',
    redirectTo: 'hospitalDetail',
    pathMatch: 'full'
  },
  { path: 'hospitalDetail', component: HospitalManagementComponent },
  { path: 'pharmacyDetail', component: PharmacyManagementComponent },
  { path: 'laboratoryDetail', component: LaboratoryManagementComponent },
  { path: 'diagnosis', component: ViewDiseaseComponent },
  { path: 'prescriptionData', component: PrescriptionDataComponent },
  { path: 'purchaseData', component: PurchaseDataComponent },
  { path: 'interimBillData', component: ViewBillEntityTypeConfigComponent },
  {
    path: 'configSettings',
    component: ConfigurationHomeComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppAdminRouteConfigModule {}
