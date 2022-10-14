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
import { PatientNurseMapComponent } from './patient-nurse-map/patient-nurse-map.component';
import { EditPatientNurseMapComponent } from './patient-nurse-map/edit-patient-nurse-map/edit-patient-nurse-map.component';
import { PatientMedicineScheduleComponent } from './patient-nurse-map/patient-medicine-schedule/patient-medicine-schedule.component';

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
  PatientMedicineScheduleComponent,
  EditPatientNurseMapComponent
];

@NgModule({
  declarations: components,
  imports: modules,
  exports: components
})
export class AppInPatientManagementModule {}
