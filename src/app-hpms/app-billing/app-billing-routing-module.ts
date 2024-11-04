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
import { MedicineExpiryReportComponent } from './medicine-expiry-report/medicine-expiry-report.component';
import { MedicineStockReportComponent } from './medicine-stock-report/medicine-stock-report.component';
import { PharmacyPeriodicReportComponent } from './pharmacy-periodic-report/pharmacy-periodic-report.component';
import { PharmacyRackReportComponent } from './pharmacy-rack-report/pharmacy-rack-report.component';
import { LaboratortPeriodicReportComponent } from './laboratort-periodic-report/laboratort-periodic-report.component';
import { ViewDrugDosageComponent } from './view-drug-dosage/view-drug-dosage.component';
import { ViewDrugFrequencyComponent } from './view-drug-frequency/view-drug-frequency.component';
import { ViewBillEntityTypeConfigComponent } from './view-bill-entity-type-config/view-bill-entity-type-config.component';
import { TaxMasterComponent } from './tax-master/tax-master.component';
import { ReturnMedicalBillComponent } from './return-medical-bill/return-medical-bill.component';
import { ViewDrugsComponent } from './view-drugs/view-drugs.component';
import { DrugsComponent } from './view-drugs/drugs/drugs.component';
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
      { path: 'drugDosage', component: ViewDrugDosageComponent },
      { path: 'tax', component: TaxMasterComponent },
      { path: 'drugFrequency', component: ViewDrugFrequencyComponent },
      { path: 'billEntity', component: ViewBillEntityTypeConfigComponent },
      { path: 'medicalBilling', component: ViewMedicalBillsComponent },
      { path: 'medicalBilling/:id', component: MedicalBillComponent },
      { path: 'returnBill', component: ReturnMedicalBillComponent },
      { path: 'laboratoryBill', component: ViewLaboratoryBillsComponent },
      { path: 'laboratoryBill/:id', component: LaboratoryBillComponent },
      { path: 'mBillTemplate', component: ViewMedicalBillTemplateComponent },
      { path: 'lBillTemplate', component: ViewLaboratoryBillTemplateComponent },
      { path: 'expiryReport', component: MedicineExpiryReportComponent },
      { path: 'stockReport', component: MedicineStockReportComponent },
      { path: 'viewPharmacyPurchase', component: ViewDrugsComponent },
      { path: 'editPharmacyStock', component: ViewDrugsComponent },
      { path: 'editMedicine/:id', component: DrugsComponent },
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
