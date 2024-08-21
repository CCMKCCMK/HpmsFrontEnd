import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { DrugsComponent } from './view-drugs/drugs/drugs.component';
import { MedicalTestComponent } from './view-medical-tests/medical-test/medical-test.component';
import { LaboratoryBillComponent } from './view-laboratory-bills/laboratory-bill/laboratory-bill.component';
import { MedicalBillComponent } from './view-medical-bills/medical-bill/medical-bill.component';
import { ViewDrugsComponent } from './view-drugs/view-drugs.component';
import { ViewLaboratoryBillsComponent } from './view-laboratory-bills/view-laboratory-bills.component';
import { ViewMedicalBillsComponent } from './view-medical-bills/view-medical-bills.component';
import { ViewMedicalTestsComponent } from './view-medical-tests/view-medical-tests.component';
import { ThermalPrintingModule } from '@reusables/thermal-printing/thermal-printing.module';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { BillingHomeComponent } from './billing-home/billing-home.component';
import { AppBillingRoutingModule } from './app-billing-routing-module';
import { PurchaseReportComponent } from 'app-hpms/app-purchase-order/purchase-report/purchase-report.component';
import { LaboratortPeriodicReportComponent } from './laboratort-periodic-report/laboratort-periodic-report.component';
import { MedicalTestReportComponent } from './medical-test-report/medical-test-report.component';
import { MedicineExpiryReportComponent } from './medicine-expiry-report/medicine-expiry-report.component';
import { MedicineStockReportComponent } from './medicine-stock-report/medicine-stock-report.component';
import { PharmacyPeriodicReportComponent } from './pharmacy-periodic-report/pharmacy-periodic-report.component';
import { PharmacyRackReportComponent } from './pharmacy-rack-report/pharmacy-rack-report.component';
import { SalesReportComponent } from './sales-report/sales-report.component';
import { LaboratoryBillTemplateComponent } from './view-laboratory-bill-template/laboratory-bill-template/laboratory-bill-template.component';
import { ViewLaboratoryBillTemplateComponent } from './view-laboratory-bill-template/view-laboratory-bill-template.component';
import { MedicalBillTemplateComponent } from './view-medical-bill-template/medical-bill-template/medical-bill-template.component';
import { ViewMedicalBillTemplateComponent } from './view-medical-bill-template/view-medical-bill-template.component';
import { MedicalSalesDetailService } from './view-medical-bills/services/medical-sales-detail.service';
import { ViewDrugDosageComponent } from './view-drug-dosage/view-drug-dosage.component';
import { ViewDrugFrequencyComponent } from './view-drug-frequency/view-drug-frequency.component';
import { ViewBillEntityTypeConfigComponent } from './view-bill-entity-type-config/view-bill-entity-type-config.component';
import { DrugDosageComponent } from './view-drug-dosage/drug-dosage/drug-dosage.component';
import { DrugFrequencyComponent } from './view-drug-frequency/drug-frequency/drug-frequency.component';
import { BillEntityTypeConfigComponent } from './view-bill-entity-type-config/bill-entity-type-config/bill-entity-type-config.component';
import { TaxMasterComponent } from './tax-master/tax-master.component';
import { EditTaxComponent } from './tax-master/edit-tax/edit-tax.component';
import { ReturnMedicalBillComponent } from './return-medical-bill/return-medical-bill.component';
import { HpmsDatePipe } from '@reusables/custompipes/hpms-date.pipe';
const componentDec = [
  ViewDrugDosageComponent,
  ViewDrugFrequencyComponent,
  ViewBillEntityTypeConfigComponent,
  BillEntityTypeConfigComponent,
  DrugDosageComponent,
  DrugFrequencyComponent,
  BillingHomeComponent,
  DrugsComponent,
  MedicalTestComponent,
  LaboratoryBillComponent,
  MedicalBillComponent,
  ViewLaboratoryBillsComponent,
  ViewMedicalBillsComponent,
  ViewDrugsComponent,
  ViewMedicalTestsComponent,
  PharmacyPeriodicReportComponent,
  MedicineExpiryReportComponent,
  MedicineStockReportComponent,
  PharmacyRackReportComponent,
  PurchaseReportComponent,
  SalesReportComponent,
  LaboratortPeriodicReportComponent,
  MedicalTestReportComponent,
  ViewMedicalBillTemplateComponent,
  ViewLaboratoryBillTemplateComponent,
  MedicalBillTemplateComponent,
  LaboratoryBillTemplateComponent,
  TaxMasterComponent,
  EditTaxComponent,
  ReturnMedicalBillComponent,
  HpmsDatePipe
];
@NgModule({
  declarations: [componentDec],
  exports: componentDec,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CustomControlsModule,
    ThermalPrintingModule,
    AppRichTextEditorModule,
    AppBillingRoutingModule
  ],
  providers: [MedicalSalesDetailService]
})
export class AppBillingModule {}
