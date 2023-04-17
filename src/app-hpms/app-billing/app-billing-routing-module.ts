import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ViewLaboratoryBillsComponent } from 'app-hpms/app-billing/view-laboratory-bills/view-laboratory-bills.component';
import { ViewMedicalBillsComponent } from 'app-hpms/app-billing/view-medical-bills/view-medical-bills.component';
import { BillingHomeComponent } from './billing-home/billing-home.component';
import { PageNotFoundComponent } from 'app-hpms/page-not-found/page-not-found.component';
export const BillingRouting: Routes = [
  {
    path: '',
    component: BillingHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'medicalBilling',
        pathMatch: 'full'
      },
      { path: 'medicalBilling', component: ViewMedicalBillsComponent },
      { path: 'laboratoryBill', component: ViewLaboratoryBillsComponent },
      { path: 'notfound', component: PageNotFoundComponent },
      { path: '**', redirectTo: 'notfound' }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(BillingRouting)],
  exports: [RouterModule]
})
export class AppBillingRoutingModule {}
