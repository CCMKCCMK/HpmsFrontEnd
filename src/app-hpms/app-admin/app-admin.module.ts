import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminComponent } from './admin/admin.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AdminHomeComponent } from './admin-home.component';
import { DiseaseComponent } from './prescription-management/disease/disease.component';
import { DrugDosageComponent } from './prescription-management/drug-dosage/drug-dosage.component';
import { DrugFrequencyComponent } from './prescription-management/drug-frequency/drug-frequency.component';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
import { PrescriptionManagementComponent } from './prescription-management/prescription-management.component';
import { AppAdminRouteConfigModule } from './app-admin.routing.module';
import { RegisterPharmacyDetailComponent } from './pharmacy-management/register-pharmacy-detail/register-pharmacy-detail.component';
import { PharmacyManagementComponent } from './pharmacy-management/pharmacy-management.component';
import { LaboratoryManagementComponent } from './laboratory-management/laboratory-management.component';
import { TaxMasterComponent } from './admin/tax-master/tax-master.component';
import { LabRegistrationComponent } from './laboratory-management/lab-registration/lab-registration.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { VendorManagementComponent } from './vendor-management/vendor-management.component';
import { VendorDetailsComponent } from './vendor-management/vendor-details/vendor-details.component';
import { SupportedServicesComponent } from './hospital-management/supported-services/supported-services.component';
import { EditSupportedServicesComponent } from './hospital-management/supported-services/edit-supported-services/edit-supported-services.component';
import { BillEntityTypeConfigComponent } from './prescription-management/bill-entity-type-config/bill-entity-type-config.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { AppConfigurationModule } from './app-configuration/app-configuration.module';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  AppConfigurationModule,
  AppAdminRouteConfigModule,
  AppRichTextEditorModule
];
const components = [
  AdminComponent,
  AdminHomeComponent,
  DiseaseComponent,
  DrugDosageComponent,
  DrugFrequencyComponent,
  HospitalManagementComponent,
  RegisterPharmacyDetailComponent,
  LabRegistrationComponent,
  PrescriptionManagementComponent,
  PharmacyManagementComponent,
  LaboratoryManagementComponent,
  TaxMasterComponent,
  VendorManagementComponent,
  VendorDetailsComponent,
  SupportedServicesComponent,
  EditSupportedServicesComponent,
  BillEntityTypeConfigComponent
];
@NgModule({
  imports: modules,
  declarations: components,
  exports: [DrugFrequencyComponent, DrugDosageComponent]
})
export class AppAdminModule {}
