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
import { SalesReportComponent } from './sales-report/sales-report.component';
import { MedicineExpiryReportComponent } from './medicine-expiry-report/medicine-expiry-report.component';
import { MedicineStockReportComponent } from './medicine-stock-report/medicine-stock-report.component';
import { PharmacyPeriodicReportComponent } from './pharmacy-periodic-report/pharmacy-periodic-report.component';
import { PharmacyRackReportComponent } from './pharmacy-rack-report/pharmacy-rack-report.component';
import { LaboratortPeriodicReportComponent } from './laboratort-periodic-report/laboratort-periodic-report.component';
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
      { path: 'salesReport', component: SalesReportComponent },
      { path: 'expiryReport', component: MedicineExpiryReportComponent },
      { path: 'stockReport', component: MedicineStockReportComponent },
      { path: 'pharmacyReport', component: PharmacyPeriodicReportComponent },
      { path: 'pharmacyRackReport', component: PharmacyRackReportComponent },
      { path: 'labSalesReport', component: LaboratortPeriodicReportComponent },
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
