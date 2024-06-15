import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminHomeComponent } from './admin-home.component';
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

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppConfigurationModule,
  AppAdminRouteConfigModule,
  AppRichTextEditorModule
];
const components = [
  AdminHomeComponent,
  DiseaseComponent,
  HospitalManagementComponent,
  RegisterPharmacyDetailComponent,
  LabRegistrationComponent,
  PharmacyManagementComponent,
  LaboratoryManagementComponent,
  SupportedServicesComponent,
  EditSupportedServicesComponent,
  ViewDiseaseComponent
];
@NgModule({
  imports: modules,
  declarations: components
})
export class AppAdminModule {}
