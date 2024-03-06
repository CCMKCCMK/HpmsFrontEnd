import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DischargeBillDetailsComponent } from './discharge-bill-details/discharge-bill-details.component';
import { DischargeBillMasterComponent } from './discharge-bill-master/discharge-bill-master.component';
import { PatientBillHomeComponent } from './patient-bill-home/patient-bill-home.component';
export const appBillRouting: Routes = [
  {
    path: '',
    component: PatientBillHomeComponent,
    children: [
      {
        path: 'patientDischargeBill/:patientId/:bookingId',
        component: DischargeBillMasterComponent
      },
      {
        path: 'patientDischargeBillDetails/:id/:patientId/:bookingId',
        component: DischargeBillDetailsComponent
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(appBillRouting)],
  exports: [RouterModule]
})
export class AppPatientBillRoutingModule {}
