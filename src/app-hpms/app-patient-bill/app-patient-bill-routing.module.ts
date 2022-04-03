import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientBillHomeComponent } from './patient-bill-home/patient-bill-home.component';
import { PatientBillEditComponent } from './patient-bill-edit/patient-bill-edit.component';
import { PatientBillViewComponent } from './patient-bill-view/patient-bill-view.component';

@NgModule({
  declarations: [PatientBillHomeComponent, PatientBillEditComponent, PatientBillViewComponent],
  imports: [CommonModule]
})
export class AppPatientBillRoutingModule {}
