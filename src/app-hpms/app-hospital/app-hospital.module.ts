import { ViewPrescriptionsComponent } from './hospital-prescription-management/view-prescriptions/view-prescriptions.component';
import { PrescriptionComponent } from './hospital-prescription-management/view-prescriptions/prescription/prescription.component';
import { AppAdminModule } from './../app-admin/app-admin.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DrugsComponent } from './view-drugs/drugs/drugs.component';
import { MedicalTestComponent } from './view-medical-tests/medical-test/medical-test.component';
import { AppHospitalRoutingModule } from './app-hospital.routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ViewLaboratoryBillsComponent } from './view-laboratory-bills/view-laboratory-bills.component';
import { ViewMedicalBillsComponent } from './view-medical-bills/view-medical-bills.component';
import { HpmsHomeComponent } from './hpms-home.component';
import { ViewDrugsComponent } from './view-drugs/view-drugs.component';
import { ViewMedicalTestsComponent } from './view-medical-tests/view-medical-tests.component';
import { LaboratoryBillComponent } from './view-laboratory-bills/laboratory-bill/laboratory-bill.component';
import { MedicalBillComponent } from './view-medical-bills/medical-bill/medical-bill.component';
import { PatientManagementComponent } from './patient-management/patient-management.component';
import { PatientRegistrationComponent } from './patient-management/patient-registration/patient-registration.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { ViewPatientHistoryComponent } from './view-patient-history/view-patient-history.component';
import { HospitalHeaderComponent } from './headers/hospital-header/hospital-header.component';
import { LaboratoyHeaderComponent } from './headers/laboratoy-header/laboratoy-header.component';
import { PharmacyHeaderComponent } from './headers/pharmacy-header/pharmacy-header.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { FormioModule } from 'angular-formio';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { BookingCalendarComponent } from './patient-management/view-bookings/booking-calendar/booking-calendar.component';
import { OnlineBookingComponent } from './patient-management/view-bookings/online-booking/online-booking.component';
import { ViewBookingsComponent } from './patient-management/view-bookings/view-bookings.component';
import { AppHpmsQrCodeModule } from '@shared/app-hpms-qr-code/app-hpms-qr-code.module';
import { PatientBookingQueueComponent } from './patient-management/view-bookings/patient-booking-queue/patient-booking-queue.component';
import { HpmsDatePipe } from '@reusables/custompipes/hpms-date.pipe';
import { TranslateModule } from '@ngx-translate/core';
import { PharmacyStockComponent } from './view-drugs/pharmacy-stock/pharmacy-stock.component';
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
  DrugsComponent,
  MedicalTestComponent,
  LaboratoryBillComponent,
  MedicalBillComponent,
  PrescriptionComponent,
  OnlineBookingComponent,
  ViewBookingsComponent,
  ViewLaboratoryBillsComponent,
  ViewMedicalBillsComponent,
  ViewPrescriptionsComponent,
  ViewDrugsComponent,
  PharmacyStockComponent,
  ViewMedicalTestsComponent,
  HospitalHeaderComponent,
  LaboratoyHeaderComponent,
  PharmacyHeaderComponent,
  BookingCalendarComponent,
  PatientManagementComponent,
  PatientRegistrationComponent,
  ViewPatientHistoryComponent,
  PatientBookingQueueComponent,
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
  exports: [
    HospitalHeaderComponent,
    DrugsComponent,
    PrescriptionComponent,
    MedicalBillComponent,
    LaboratoryBillComponent,
    MedicalTestComponent
  ]
})
export class AppHospitalModule {}
