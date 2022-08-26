import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InPatientDoctorsMapComponent } from './in-patient-doctors-map/in-patient-doctors-map.component';
import { EditInPatientDoctorMapComponent } from './in-patient-doctors-map/edit-in-patient-doctor-map/edit-in-patient-doctor-map.component';
import { InPatientRadiologyComponent } from './in-patient-radiology/in-patient-radiology.component';
import { EditInPatientRadiologyComponent } from './in-patient-radiology/edit-in-patient-radiology/edit-in-patient-radiology.component';
import { InPatientScheduleComponent } from './in-patient-schedule/in-patient-schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { EditInPatientScheduleComponent } from './in-patient-schedule/edit-in-patient-schedule/edit-in-patient-schedule.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { PatientMtpComponent } from './patient-mtp/patient-mtp.component';
import { PatientMtpEditComponent } from './patient-mtp/patient-mtp-edit/patient-mtp-edit.component';
import { OperationTheaterPatientMapComponent } from './operation-theater-patient-map/operation-theater-patient-map.component';
import { PatientMedicineMapComponent } from './patient-medicine-map/patient-medicine-map.component';
import { PatientNurseMapComponent } from './patient-nurse-map/patient-nurse-map.component';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  TranslateModule,
  AppRichTextEditorModule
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
  OperationTheaterPatientMapComponent,
  PatientMedicineMapComponent
];

@NgModule({
  declarations: components,
  imports: modules,
  exports: components
})
export class AppInPatientManagementModule {}
