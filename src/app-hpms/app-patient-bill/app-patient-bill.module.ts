import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientBillEditComponent } from './patient-bill-edit/patient-bill-edit.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { PatientBillReportComponent } from './patient-bill-report/patient-bill-report.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { DischargeBillDetailsComponent } from './discharge-bill-details/discharge-bill-details.component';
import { EditDischargeBillDetailsComponent } from './discharge-bill-details/edit-discharge-bill-details/edit-discharge-bill-details.component';
import { DischargeBillMasterComponent } from './discharge-bill-master/discharge-bill-master.component';
import { EditDischargeBillMasterComponent } from './discharge-bill-master/edit-discharge-bill-master/edit-discharge-bill-master.component';
import { AppPatientBillRoutingModule } from './app-patient-bill-routing.module';
import { PatientBillEntryComponent } from './patient-bill-edit/patient-bill-entry/patient-bill-entry.component';
import { PatientBillHomeComponent } from './patient-bill-home/patient-bill-home.component';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  AppPatientBillRoutingModule,
  CustomControlsModule,
  AppRichTextEditorModule
];
const declarations = [
  PatientBillHomeComponent,
  PatientBillEditComponent,
  PatientBillEntryComponent,
  PatientBillReportComponent,
  DischargeBillMasterComponent,
  EditDischargeBillMasterComponent,
  DischargeBillDetailsComponent,
  EditDischargeBillDetailsComponent
];
@NgModule({
  declarations: declarations,
  imports: modules,
  exports: declarations
})
export class AppPatientBillModule {}
