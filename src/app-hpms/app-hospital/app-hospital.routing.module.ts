import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HpmsHomeComponent } from './hpms-home.component';
import { PageNotFoundComponent } from 'app-hpms/page-not-found/page-not-found.component';
import { PatientLabTestBookingComponent } from './patient-lab-test-booking/patient-lab-test-booking.component';
import { PatientLabTestBookingQueueComponent } from './patient-lab-test-booking/patient-lab-test-booking-queue/patient-lab-test-booking-queue.component';
import { PharmacyStockComponent } from 'app-hpms/app-billing/view-drugs/pharmacy-stock/pharmacy-stock.component';
import { ViewDrugsComponent } from 'app-hpms/app-billing/view-drugs/view-drugs.component';
import { ViewMedicalTestsComponent } from 'app-hpms/app-billing/view-medical-tests/view-medical-tests.component';
import { ManageDoctorsComponent } from './app-doctor/manage-doctors/manage-doctors.component';
import { ViewCaseSheetsComponent } from './app-case-sheets/view-case-sheets/view-case-sheets.component';
import { PurchaseOrderHomeComponent } from './app-purchase-order/purchase-order-home/purchase-order-home.component';
import { PurchaseEnrtyMainComponent } from './app-purchase-order/purchase-order-list/purchase-enrty-main/purchase-enrty-main.component';
export const HospitalRouting: Routes = [
  {
    path: '',
    component: HpmsHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'doctorHome',
        pathMatch: 'full'
      },

      { path: 'drugs', component: ViewDrugsComponent },
      { path: 'pharmacyStock', component: PharmacyStockComponent },
      { path: 'medicalTest', component: ViewMedicalTestsComponent },
      { path: 'labTestBooking', component: PatientLabTestBookingComponent },
      { path: 'labTestBookingQueue', component: PatientLabTestBookingQueueComponent },
      { path: 'doctorHome', component: ManageDoctorsComponent },
      { path: 'caseSheets', component: ViewCaseSheetsComponent },
      {
        path: 'purchaseOrder',
        component: PurchaseOrderHomeComponent
      },
      {
        path: 'purchaseOrder/:id',
        component: PurchaseEnrtyMainComponent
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
