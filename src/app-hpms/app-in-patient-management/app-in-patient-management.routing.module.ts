import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PatientHomeComponent } from './patient-home/patient-home.component';
import { PatientBillReportComponent } from 'app-hpms/app-patient-bill/patient-bill-report/patient-bill-report.component';
import { ViewPrescriptionsComponent } from './prescription-management/view-prescriptions/view-prescriptions.component';
import { PatientManagementComponent } from './patient-management/patient-management.component';
import { PatientBookingQueueComponent } from './patient-management/view-bookings/patient-booking-queue/patient-booking-queue.component';
import { ViewBookingsComponent } from './patient-management/view-bookings/view-bookings.component';
import { PatientMtpComponent } from './patient-mtp/patient-mtp.component';
import { ViewPrescriptionTemplateComponent } from './prescription-management/view-prescription-template/view-prescription-template.component';
export const HospitalRouting: Routes = [
  {
    path: '',
    component: PatientHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'patientBooking',
        pathMatch: 'full'
      },
      { path: 'patientRegistration', component: PatientManagementComponent },
      { path: 'patientBooking', component: ViewBookingsComponent },
      { path: 'patinetBookingQueue', component: PatientBookingQueueComponent },
      { path: 'prescription', component: ViewPrescriptionsComponent },
      { path: 'patientIntrimReport', component: PatientBillReportComponent },
      { path: 'patientMtpReports', component: PatientMtpComponent },
      { path: 'prescriptionTemplate', component: ViewPrescriptionTemplateComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalRouting)],
  exports: [RouterModule]
})
export class AppPatientRoutingModule {}
