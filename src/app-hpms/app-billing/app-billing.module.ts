import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { DrugsComponent } from './view-drugs/drugs/drugs.component';
import { MedicalTestComponent } from './view-medical-tests/medical-test/medical-test.component';
import { LaboratoryBillComponent } from './view-laboratory-bills/laboratory-bill/laboratory-bill.component';
import { MedicalBillComponent } from './view-medical-bills/medical-bill/medical-bill.component';
import { PharmacyStockComponent } from './view-drugs/pharmacy-stock/pharmacy-stock.component';
import { ViewDrugsComponent } from './view-drugs/view-drugs.component';
import { ViewLaboratoryBillsComponent } from './view-laboratory-bills/view-laboratory-bills.component';
import { ViewMedicalBillsComponent } from './view-medical-bills/view-medical-bills.component';
import { ViewMedicalTestsComponent } from './view-medical-tests/view-medical-tests.component';
import { ThermalPrintingModule } from '@reusables/thermal-printing/thermal-printing.module';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { BillingHomeComponent } from './billing-home/billing-home.component';
import { AppBillingRoutingModule } from './app-billing-routing-module';
const componentDec = [
  BillingHomeComponent,
  DrugsComponent,
  MedicalTestComponent,
  LaboratoryBillComponent,
  MedicalBillComponent,
  ViewLaboratoryBillsComponent,
  ViewMedicalBillsComponent,
  ViewDrugsComponent,
  PharmacyStockComponent,
  ViewMedicalTestsComponent
];
@NgModule({
  declarations: componentDec,
  exports: componentDec,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CustomControlsModule,
    AppLayoutModule,
    TranslateModule,
    ThermalPrintingModule,
    AppRichTextEditorModule,
    AppBillingRoutingModule
  ]
})
export class AppBillingModule {}
