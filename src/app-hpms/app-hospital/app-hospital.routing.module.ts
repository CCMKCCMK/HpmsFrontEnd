import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ViewLaboratoryBillsComponent } from './view-laboratory-bills/view-laboratory-bills.component';
import { HpmsHomeComponent } from './hpms-home.component';
import { ViewDrugsComponent } from './view-drugs/view-drugs.component';
import { ViewMedicalTestsComponent } from './view-medical-tests/view-medical-tests.component';
import { PatientManagementComponent } from './patient-management/patient-management.component';
import { ViewPrescriptionsComponent } from './hospital-prescription-management/view-prescriptions/view-prescriptions.component';
import { ViewPrescriptionTemplateComponent } from './hospital-prescription-management/view-prescription-template/view-prescription-template.component';
import { ViewBookingsComponent } from './patient-management/view-bookings/view-bookings.component';
import { ViewMedicalBillsComponent } from './view-medical-bills/view-medical-bills.component';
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
      { path: 'medicalBilling', component: ViewMedicalBillsComponent },
      { path: 'prescription', component: ViewPrescriptionsComponent },
      { path: 'laboratoryBill', component: ViewLaboratoryBillsComponent },
      { path: 'drugs', component: ViewDrugsComponent },
      { path: 'medicalTest', component: ViewMedicalTestsComponent },
      { path: 'prescriptionTemplate', component: ViewPrescriptionTemplateComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalRouting)],
  exports: [RouterModule]
})
export class AppHpmsRoutingModule {}
