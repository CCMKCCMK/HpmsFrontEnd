import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
import { AppAdminRouteConfigModule } from './app-admin.routing.module';
import { RegisterPharmacyDetailComponent } from './pharmacy-management/register-pharmacy-detail/register-pharmacy-detail.component';
import { PharmacyManagementComponent } from './pharmacy-management/pharmacy-management.component';
import { LaboratoryManagementComponent } from './laboratory-management/laboratory-management.component';
import { LabRegistrationComponent } from './laboratory-management/lab-registration/lab-registration.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { SupportedServicesComponent } from './hospital-management/supported-services/supported-services.component';
import { EditSupportedServicesComponent } from './hospital-management/supported-services/edit-supported-services/edit-supported-services.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { AppConfigurationModule } from './app-configuration/app-configuration.module';
import { DiseaseComponent } from './view-disease/disease/disease.component';
import { ViewDiseaseComponent } from './view-disease/view-disease.component';

import { ClarityModule } from '@clr/angular';
import { PrescriptionDataComponent } from './prescription-data/prescription-data.component';
import { PurchaseDataComponent } from './purchase-data/purchase-data.component';

// Imported prescription and billing components
import { ViewDrugDosageComponent } from 'app-hpms/app-billing/view-drug-dosage/view-drug-dosage.component';
import { DrugDosageComponent } from 'app-hpms/app-billing/view-drug-dosage/drug-dosage/drug-dosage.component';
import { ViewDrugFrequencyComponent } from 'app-hpms/app-billing/view-drug-frequency/view-drug-frequency.component';
import { DrugFrequencyComponent } from 'app-hpms/app-billing/view-drug-frequency/drug-frequency/drug-frequency.component';
import { ViewBillEntityTypeConfigComponent } from 'app-hpms/app-billing/view-bill-entity-type-config/view-bill-entity-type-config.component';
import { BillEntityTypeConfigComponent } from 'app-hpms/app-billing/view-bill-entity-type-config/bill-entity-type-config/bill-entity-type-config.component';

// Imported purchase components
import { MedicineListComponent } from 'app-hpms/app-purchase-order/medicine-list/medicine-list.component';
import { MedicineEntryComponent } from 'app-hpms/app-purchase-order/medicine-list/medicine-entry/medicine-entry.component';
import { VendorManagementComponent } from 'app-hpms/app-purchase-order/vendor-management/vendor-management.component';
import { VendorDetailsComponent } from 'app-hpms/app-purchase-order/vendor-management/vendor-details/vendor-details.component';

const modules = [
  CommonModule,
  FormsModule,
  ClarityModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppConfigurationModule,
  AppAdminRouteConfigModule,
  AppRichTextEditorModule
];
const components = [
  DiseaseComponent,
  HospitalManagementComponent,
  RegisterPharmacyDetailComponent,
  LabRegistrationComponent,
  PharmacyManagementComponent,
  LaboratoryManagementComponent,
  SupportedServicesComponent,
  EditSupportedServicesComponent,
  ViewDiseaseComponent,
  PrescriptionDataComponent,
  PurchaseDataComponent,
  ViewDrugDosageComponent,
  DrugDosageComponent,
  ViewDrugFrequencyComponent,
  DrugFrequencyComponent,
  ViewBillEntityTypeConfigComponent,
  BillEntityTypeConfigComponent,
  MedicineListComponent,
  MedicineEntryComponent,
  VendorManagementComponent,
  VendorDetailsComponent
];
@NgModule({
  imports: modules,
  declarations: components
})
export class AppAdminModule {}
