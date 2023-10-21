import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ViewLaboratoryBillsComponent } from 'app-hpms/app-billing/view-laboratory-bills/view-laboratory-bills.component';
import { ViewMedicalBillsComponent } from 'app-hpms/app-billing/view-medical-bills/view-medical-bills.component';
import { BillingHomeComponent } from './billing-home/billing-home.component';
import { PageNotFoundComponent } from 'app-hpms/page-not-found/page-not-found.component';
import { ViewLaboratoryBillTemplateComponent } from './view-laboratory-bill-template/view-laboratory-bill-template.component';
import { ViewMedicalBillTemplateComponent } from './view-medical-bill-template/view-medical-bill-template.component';
import { MedicalBillComponent } from './view-medical-bills/medical-bill/medical-bill.component';
import { LaboratoryBillComponent } from './view-laboratory-bills/laboratory-bill/laboratory-bill.component';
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
      { path: 'medicalBilling/:id', component: MedicalBillComponent },
      { path: 'laboratoryBill', component: ViewLaboratoryBillsComponent },
      { path: 'laboratoryBill/:id', component: LaboratoryBillComponent },
      { path: 'mBillTemplate', component: ViewMedicalBillTemplateComponent },
      { path: 'lBillTemplate', component: ViewLaboratoryBillTemplateComponent },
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
