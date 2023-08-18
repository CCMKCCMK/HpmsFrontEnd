import { AppAdminModule } from './../app-admin/app-admin.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppHospitalRoutingModule } from './app-hospital.routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { HpmsHomeComponent } from './hpms-home.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { HospitalHeaderComponent } from './headers/hospital-header/hospital-header.component';
import { LaboratoyHeaderComponent } from './headers/laboratoy-header/laboratoy-header.component';
import { PharmacyHeaderComponent } from './headers/pharmacy-header/pharmacy-header.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { FormioModule } from 'angular-formio';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { HpmsDatePipe } from '@reusables/custompipes/hpms-date.pipe';
import { PatientLabTestBookingComponent } from './patient-lab-test-booking/patient-lab-test-booking.component';
import { EditPatientLabTestBookingComponent } from './patient-lab-test-booking/edit-patient-lab-test-booking/edit-patient-lab-test-booking.component';
import { PatientLabTestBookingQueueComponent } from './patient-lab-test-booking/patient-lab-test-booking-queue/patient-lab-test-booking-queue.component';
import { AppInPatientManagementModule } from 'app-hpms/app-in-patient-management/app-in-patient-management.module';
import { AppBillingModule } from 'app-hpms/app-billing/app-billing.module';
import { ThermalPrintingModule } from '@reusables/thermal-printing/thermal-printing.module';
import { AppCaseSheetsModule } from './app-case-sheets/app-case-sheets.module';
import { AppDoctorModule } from './app-doctor/app-doctor.module';
import { AppPurchaseOrderModule } from './app-purchase-order/app-purchase-order.module';
const modules = [
  CommonModule,
  AppLayoutModule,
  CalendarModule.forRoot({
    provide: DateAdapter,
    useFactory: adapterFactory
  }),
  FormsModule,
  FormioModule,
  ReactiveFormsModule,
  AppRichTextEditorModule,
  CustomControlsModule,
  AppHospitalRoutingModule,
  AppAdminModule,
  ThermalPrintingModule,
  AppBillingModule,
  AppInPatientManagementModule,
  AppCaseSheetsModule,
  AppDoctorModule,
  AppPurchaseOrderModule
];
const components = [
  HpmsHomeComponent,
  HospitalHeaderComponent,
  LaboratoyHeaderComponent,
  PharmacyHeaderComponent,
  PatientLabTestBookingComponent,
  EditPatientLabTestBookingComponent,
  PatientLabTestBookingQueueComponent,
  HpmsDatePipe
];
@NgModule({
  imports: modules,
  declarations: components,
  exports: [HospitalHeaderComponent]
})
export class AppHospitalModule {}
