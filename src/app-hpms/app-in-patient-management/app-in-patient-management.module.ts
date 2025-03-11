import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InPatientDoctorsMapComponent } from './in-patient-doctors-map/in-patient-doctors-map.component';
import { EditInPatientDoctorMapComponent } from './in-patient-doctors-map/edit-in-patient-doctor-map/edit-in-patient-doctor-map.component';
import { InPatientRadiologyComponent } from './in-patient-radiology/in-patient-radiology.component';
import { EditInPatientRadiologyComponent } from './in-patient-radiology/edit-in-patient-radiology/edit-in-patient-radiology.component';
import { InPatientScheduleComponent } from './in-patient-schedule/in-patient-schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { EditInPatientScheduleComponent } from './in-patient-schedule/edit-in-patient-schedule/edit-in-patient-schedule.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { PatientMtpComponent } from './patient-mtp/patient-mtp.component';
import { PatientMtpEditComponent } from './patient-mtp/patient-mtp-edit/patient-mtp-edit.component';
import { PatientNurseMapComponent } from './patient-nurse-map/patient-nurse-map.component';
import { EditPatientNurseMapComponent } from './patient-nurse-map/edit-patient-nurse-map/edit-patient-nurse-map.component';
import { PatientManagementComponent } from './patient-management/patient-management.component';
import { PatientRegistrationComponent } from './patient-management/patient-registration/patient-registration.component';
import { BookingCalendarComponent } from './patient-management/view-bookings/booking-calendar/booking-calendar.component';
import { OnlineBookingComponent } from './patient-management/view-bookings/online-booking/online-booking.component';
import { ViewBookingsComponent } from './patient-management/view-bookings/view-bookings.component';
import { PatientBookingQueueComponent } from './patient-management/view-bookings/patient-booking-queue/patient-booking-queue.component';
import { PrescriptionRequestComponent } from './prescription-management/prescription-request/prescription-request.component';
import { PrescriptionRequestEditComponent } from './prescription-management/prescription-request-edit/prescription-request-edit.component';
import { ViewPrescriptionsComponent } from './prescription-management/view-prescriptions/view-prescriptions.component';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { AppBillingModule } from 'app-hpms/app-billing/app-billing.module';
import { ViewPatientHistoryComponent } from './view-patient-history/view-patient-history.component';
import { ThermalPrintingModule } from '@reusables/thermal-printing/thermal-printing.module';
import { AppPatientBillModule } from 'app-hpms/app-patient-bill/app-patient-bill.module';
import { AppPatientRoutingModule } from './app-in-patient-management.routing.module';
import { AppWardBedManagementModule } from 'app-hpms/app-ward-bed-management/app-ward-bed-management.module';
import { AppHpmsQrCodeModule } from '@shared/app-hpms-qr-code/app-hpms-qr-code.module';
import { AppDoctorModule } from 'app-hpms/app-hospital/app-doctor/app-doctor.module';
import { PrescriptionTemplateComponent } from './prescription-management/view-prescription-template/prescription-template/prescription-template.component';
import { ViewPrescriptionTemplateComponent } from './prescription-management/view-prescription-template/view-prescription-template.component';
import { PrescriptionComponent } from './prescription-management/view-prescriptions/prescription/prescription.component';
import { PatientAppointmentDetailService } from './patient-management/patient-appointment-detail.service';
import { PatientPeriodicReportComponent } from './patient-report/patient-periodic-report/patient-periodic-report.component';
import { PatientReportByFilterComponent } from './patient-report/patient-report-by-filter/patient-report-by-filter.component';
import { PatientBookingDetailComponent } from './patient-management/view-bookings/patient-booking-detail/patient-booking-detail.component';
import { OutPatientScheduleComponent } from './out-patient-schedule/out-patient-schedule.component';
import { EditOutPatientScheduleComponent } from './out-patient-schedule/edit-out-patient-schedule/edit-out-patient-schedule.component';
import { PatientAllergicAndPastHistoryComponent } from './patient-management/patient-allergic-and-past-history/patient-allergic-and-past-history.component';
import { OnGoingCriticalTreatmentsComponent } from './on-going-critical-treatments/on-going-critical-treatments.component';
import { EditOnGoingCriticalTreatmentsComponent } from './on-going-critical-treatments/edit-on-going-critical-treatments/edit-on-going-critical-treatments.component';
import { DentalTeethStructureComponent } from './dental-teeth-structure/dental-teeth-structure.component';
import { OnGoingCriticalTreatmentsService } from './Services/on-going-critical-treatments.service';
import { PatientOnGoingTreatmentsService } from './Services/patient-on-going-treatments.service';
import { DentalPatientTeethExaminationService } from './Services/dental-patient-teeth-examination.service';
import { PatientOGoinGTreatmentTransactionService } from './Services/patient-on-going-treatment.transaction.service';
import { AppointmentRegistrationService } from './patient-management/patient-registration/services/appointment-registration.service';
import { BookingService } from './patient-management/view-bookings/services/booking.service';
const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  CalendarModule.forRoot({
    provide: DateAdapter,
    useFactory: adapterFactory
  }),
  AppPatientRoutingModule,
  AppRichTextEditorModule,
  AppBillingModule,
  AppPatientBillModule,
  ThermalPrintingModule,
  AppWardBedManagementModule,
  AppHpmsQrCodeModule,
  AppDoctorModule
];

const components = [
  InPatientDoctorsMapComponent,
  EditInPatientDoctorMapComponent,
  InPatientRadiologyComponent,
  EditInPatientRadiologyComponent,
  InPatientScheduleComponent,
  EditInPatientScheduleComponent,
  PatientMtpComponent,
  PatientMtpEditComponent,
  PatientNurseMapComponent,
  EditPatientNurseMapComponent,
  BookingCalendarComponent,
  PatientManagementComponent,
  PatientRegistrationComponent,
  OnlineBookingComponent,
  ViewBookingsComponent,
  PatientBookingQueueComponent,
  PrescriptionRequestComponent,
  PrescriptionRequestEditComponent,
  PrescriptionComponent,
  ViewPrescriptionsComponent,
  ViewPatientHistoryComponent,
  ViewPrescriptionTemplateComponent,
  PrescriptionTemplateComponent,
  PatientPeriodicReportComponent,
  PatientReportByFilterComponent,
  PatientBookingDetailComponent,
  OutPatientScheduleComponent,
  EditOutPatientScheduleComponent,
  DentalTeethStructureComponent,
  PatientAllergicAndPastHistoryComponent,
  OnGoingCriticalTreatmentsComponent,
  EditOnGoingCriticalTreatmentsComponent
];

@NgModule({
  declarations: components,
  imports: modules,
  exports: components,
  providers: [
    BookingService,
    PatientAppointmentDetailService,
    OnGoingCriticalTreatmentsService,
    PatientOnGoingTreatmentsService,
    DentalPatientTeethExaminationService,
    PatientOGoinGTreatmentTransactionService,
    AppointmentRegistrationService
  ]
})
export class AppInPatientManagementModule {}
