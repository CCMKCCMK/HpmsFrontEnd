import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PatientBillReportComponent } from 'app-hpms/app-patient-bill/patient-bill-report/patient-bill-report.component';
import { ViewPrescriptionsComponent } from './prescription-management/view-prescriptions/view-prescriptions.component';
import { PatientManagementComponent } from './patient-management/patient-management.component';
import { PatientBookingQueueComponent } from './patient-management/view-bookings/patient-booking-queue/patient-booking-queue.component';
import { ViewBookingsComponent } from './patient-management/view-bookings/view-bookings.component';
import { PatientMtpComponent } from './patient-mtp/patient-mtp.component';
import { ViewPrescriptionTemplateComponent } from './prescription-management/view-prescription-template/view-prescription-template.component';
import { OnlineBookingComponent } from './patient-management/view-bookings/online-booking/online-booking.component';
import { ViewPatientHistoryComponent } from './view-patient-history/view-patient-history.component';
import { PrescriptionComponent } from './prescription-management/view-prescriptions/prescription/prescription.component';
import { PatientPeriodicReportComponent } from './patient-report/patient-periodic-report/patient-periodic-report.component';
import { PatientReportByFilterComponent } from './patient-report/patient-report-by-filter/patient-report-by-filter.component';
import { PatientMtpEditComponent } from './patient-mtp/patient-mtp-edit/patient-mtp-edit.component';
import { PatientRegistrationComponent } from './patient-management/patient-registration/patient-registration.component';
import { OnGoingCriticalTreatmentsComponent } from './on-going-critical-treatments/on-going-critical-treatments.component';

export const HospitalRouting: Routes = [
  {
    path: '',
    redirectTo: 'patientBooking',
    pathMatch: 'full'
  },
  { path: 'patientRegistration', component: PatientManagementComponent },
  { path: 'patientRegistration/:patientId', component: PatientRegistrationComponent },
  { path: 'patientBooking', component: ViewBookingsComponent },
  {
    path: 'patientBooking/:bookingId/:isInPatient',
    component: OnlineBookingComponent
  },
  {
    path: 'patientHistory/:patientId',
    component: ViewPatientHistoryComponent
  },
  { path: 'patientBookingQueue', component: PatientBookingQueueComponent },
  { path: 'patinetBookingQueue', component: PatientBookingQueueComponent },
  { path: 'prescription', component: ViewPrescriptionsComponent },
  {
    path: 'prescription/:bookingId',
    component: PrescriptionComponent
  },
  { path: 'patientIntrimReport', component: PatientBillReportComponent },
  { path: 'patientMtpReports/:id', component: PatientMtpEditComponent },
  { path: 'patientMtpReports', component: PatientMtpComponent },
  { path: 'prescriptionTemplate', component: ViewPrescriptionTemplateComponent },
  { path: 'reportByDate', component: PatientPeriodicReportComponent },
  { path: 'genericReport', component: PatientReportByFilterComponent },
  { path: 'critialIllness', component: OnGoingCriticalTreatmentsComponent }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalRouting)],
  exports: [RouterModule]
})
export class AppPatientRoutingModule {}
