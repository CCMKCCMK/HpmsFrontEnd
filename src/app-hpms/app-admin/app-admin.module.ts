import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminComponent } from './admin/admin.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AdminHomeComponent } from './admin-home.component';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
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
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { AppConfigurationModule } from './app-configuration/app-configuration.module';
import { DiseaseComponent } from './view-disease/disease/disease.component';
import { DrugDosageComponent } from './view-drug-dosage/drug-dosage/drug-dosage.component';
import { DrugFrequencyComponent } from './view-drug-frequency/drug-frequency/drug-frequency.component';
import { ViewDrugFrequencyComponent } from './view-drug-frequency/view-drug-frequency.component';
import { BillEntityTypeConfigComponent } from './view-bill-entity-type-config/bill-entity-type-config/bill-entity-type-config.component';
import { ViewDrugDosageComponent } from './view-drug-dosage/view-drug-dosage.component';
import { ViewDiseaseComponent } from './view-disease/view-disease.component';
import { ViewBillEntityTypeConfigComponent } from './view-bill-entity-type-config/view-bill-entity-type-config.component';
import { DrugDosageService } from './prescription-management/services/drug-dosage.service';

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
  PharmacyManagementComponent,
  LaboratoryManagementComponent,
  TaxMasterComponent,
  VendorManagementComponent,
  VendorDetailsComponent,
  SupportedServicesComponent,
  EditSupportedServicesComponent,
  BillEntityTypeConfigComponent,
  ViewDrugDosageComponent,
  ViewDrugFrequencyComponent,
  ViewDiseaseComponent,
  ViewBillEntityTypeConfigComponent
];
@NgModule({
  imports: modules,
  declarations: components,
  providers: [DrugDosageService],
  exports: [DrugFrequencyComponent, DrugDosageComponent]
})
export class AppAdminModule {}
