import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HpmsHomeComponent } from './hpms-home.component';
import { PatientManagementComponent } from '../app-in-patient-management/patient-management/patient-management.component';
import { ViewBookingsComponent } from '../app-in-patient-management/patient-management/view-bookings/view-bookings.component';
import { PageNotFoundComponent } from 'app-hpms/page-not-found/page-not-found.component';
import { PatientBookingQueueComponent } from '../app-in-patient-management/patient-management/view-bookings/patient-booking-queue/patient-booking-queue.component';
import { PatientLabTestBookingComponent } from './patient-lab-test-booking/patient-lab-test-booking.component';
import { PatientLabTestBookingQueueComponent } from './patient-lab-test-booking/patient-lab-test-booking-queue/patient-lab-test-booking-queue.component';
import { PatientMtpComponent } from 'app-hpms/app-in-patient-management/patient-mtp/patient-mtp.component';
import { PatientBillReportComponent } from 'app-hpms/app-patient-bill/patient-bill-report/patient-bill-report.component';
import { PharmacyStockComponent } from 'app-hpms/app-billing/view-drugs/pharmacy-stock/pharmacy-stock.component';
import { ViewDrugsComponent } from 'app-hpms/app-billing/view-drugs/view-drugs.component';
import { ViewLaboratoryBillsComponent } from 'app-hpms/app-billing/view-laboratory-bills/view-laboratory-bills.component';
import { ViewMedicalBillsComponent } from 'app-hpms/app-billing/view-medical-bills/view-medical-bills.component';
import { ViewMedicalTestsComponent } from 'app-hpms/app-billing/view-medical-tests/view-medical-tests.component';
import { ViewPrescriptionsComponent } from 'app-hpms/app-in-patient-management/hospital-prescription-management/view-prescriptions/view-prescriptions.component';
export const HospitalRouting: Routes = [
  {
    path: '',
    component: HpmsHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'patientBooking',
        pathMatch: 'full'
      },
      { path: 'patientRegistration', component: PatientManagementComponent },
      { path: 'patientBooking', component: ViewBookingsComponent },
      { path: 'patinetBookingQueue', component: PatientBookingQueueComponent },
      { path: 'medicalBilling', component: ViewMedicalBillsComponent },
      { path: 'prescription', component: ViewPrescriptionsComponent },
      { path: 'laboratoryBill', component: ViewLaboratoryBillsComponent },
      { path: 'drugs', component: ViewDrugsComponent },
      { path: 'pharmacyStock', component: PharmacyStockComponent },
      { path: 'medicalTest', component: ViewMedicalTestsComponent },
      { path: 'labTestBooking', component: PatientLabTestBookingComponent },
      { path: 'labTestBookingQueue', component: PatientLabTestBookingQueueComponent },
      { path: 'patientIntrimReport', component: PatientBillReportComponent },
      { path: 'patientMtpReports', component: PatientMtpComponent },
      { path: 'doctorHome', loadChildren: () => import('../app-doctor/app-doctor.module').then(m => m.AppDoctorModule) },
      { path: 'caseSheets', loadChildren: () => import('../app-case-sheets/app-case-sheets.module').then(m => m.AppCaseSheetsModule) },
      {
        path: 'purchaseOrder',
        loadChildren: () => import('../app-purchase-order/app-purchase-order.module').then(m => m.AppPurchaseOrderModule)
      },
      { path: 'notfound', component: PageNotFoundComponent },
      { path: '**', redirectTo: 'notfound' }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalRouting)],
  exports: [RouterModule]
})
export class AppHospitalRoutingModule {}
