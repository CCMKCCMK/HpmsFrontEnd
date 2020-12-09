import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminComponent } from './admin/admin.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AdminHomeComponent } from './admin-home.component';
import { UserRegistrationComponent } from './admin/user-registration/user-registration.component';
import { DiseaseComponent } from './prescription-management/disease/disease.component';
import { DrugDosageComponent } from './prescription-management/drug-dosage/drug-dosage.component';
import { DrugFrequencyComponent } from './prescription-management/drug-frequency/drug-frequency.component';
import { HospitalManagementComponent } from './hospital-management/hospital-management.component';
import { PrescriptionManagementComponent } from './prescription-management/prescription-management.component';
import { AppAdminRoutingModule } from './app-admin.routing.module';
import { RegisterPharmacyDetailComponent } from './pharmacy-management/register-pharmacy-detail/register-pharmacy-detail.component';
import { PharmacyManagementComponent } from './pharmacy-management/pharmacy-management.component';
import { LaboratoryManagementComponent } from './laboratory-management/laboratory-management.component';
import { TaxMasterComponent } from './admin/tax-master/tax-master.component';
import { LabRegistrationComponent } from './laboratory-management/lab-registration/lab-registration.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { ClarityModule } from '@clr/angular';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  ClarityModule,
  CustomControlsModule,
  AppLayoutModule,
  AppAdminRoutingModule
];
const components = [
  AdminComponent,
  AdminHomeComponent,
  UserRegistrationComponent,
  DiseaseComponent,
  DrugDosageComponent,
  DrugFrequencyComponent,
  HospitalManagementComponent,
  RegisterPharmacyDetailComponent,
  LabRegistrationComponent,
  PrescriptionManagementComponent,
  PharmacyManagementComponent,
  LaboratoryManagementComponent,
  TaxMasterComponent
];
@NgModule({
  imports: modules,
  declarations: components,
  exports: [DrugFrequencyComponent]
})
export class AppAdminModule {}
