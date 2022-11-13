import { ViewPrescriptionsComponent } from './hospital-prescription-management/view-prescriptions/view-prescriptions.component';
import { PrescriptionComponent } from './hospital-prescription-management/view-prescriptions/prescription/prescription.component';
import { AppAdminModule } from './../app-admin/app-admin.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppHospitalRoutingModule } from './app-hospital.routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { HpmsHomeComponent } from './hpms-home.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { ViewPatientHistoryComponent } from './view-patient-history/view-patient-history.component';
import { HospitalHeaderComponent } from './headers/hospital-header/hospital-header.component';
import { LaboratoyHeaderComponent } from './headers/laboratoy-header/laboratoy-header.component';
import { PharmacyHeaderComponent } from './headers/pharmacy-header/pharmacy-header.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { FormioModule } from 'angular-formio';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppHpmsQrCodeModule } from '@shared/app-hpms-qr-code/app-hpms-qr-code.module';
import { HpmsDatePipe } from '@reusables/custompipes/hpms-date.pipe';
import { TranslateModule } from '@ngx-translate/core';
import { PatientLabTestBookingComponent } from './patient-lab-test-booking/patient-lab-test-booking.component';
import { EditPatientLabTestBookingComponent } from './patient-lab-test-booking/edit-patient-lab-test-booking/edit-patient-lab-test-booking.component';
import { PatientLabTestBookingQueueComponent } from './patient-lab-test-booking/patient-lab-test-booking-queue/patient-lab-test-booking-queue.component';
import { PrescriptionRequestComponent } from './hospital-prescription-management/prescription-request/prescription-request.component';
import { PrescriptionRequestEditComponent } from './hospital-prescription-management/prescription-request-edit/prescription-request-edit.component';
import { AppPatientBillModule } from 'app-hpms/app-patient-bill/app-patient-bill.module';
import { AppInPatientManagementModule } from 'app-hpms/app-in-patient-management/app-in-patient-management.module';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';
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
  AppHpmsQrCodeModule,
  TranslateModule,
  AppInPatientManagementModule,
  AppPatientBillModule,
  AppJqUiWidgetsModule
];
const components = [
  HpmsHomeComponent,
  PrescriptionComponent,
  ViewPrescriptionsComponent,
  HospitalHeaderComponent,
  LaboratoyHeaderComponent,
  PharmacyHeaderComponent,
  ViewPatientHistoryComponent,
  PatientLabTestBookingComponent,
  EditPatientLabTestBookingComponent,
  PatientLabTestBookingQueueComponent,
  PrescriptionRequestComponent,
  PrescriptionRequestEditComponent,
  HpmsDatePipe
];
@NgModule({
  imports: modules,
  declarations: components,
  exports: [HospitalHeaderComponent, PrescriptionComponent]
})
export class AppHospitalModule {}
