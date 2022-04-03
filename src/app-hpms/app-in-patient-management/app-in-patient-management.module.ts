import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InPatientDoctorsMapComponent } from './in-patient-doctors-map/in-patient-doctors-map.component';
import { EditInPatientDoctorMapComponent } from './in-patient-doctors-map/edit-in-patient-doctor-map/edit-in-patient-doctor-map.component';
import { InPatientLaboratoryMapComponent } from './in-patient-laboratory-map/in-patient-laboratory-map.component';
import { EditInPatientLaboratoryMapComponent } from './in-patient-laboratory-map/edit-in-patient-laboratory-map/edit-in-patient-laboratory-map.component';
import { InPatientRadiologyComponent } from './in-patient-radiology/in-patient-radiology.component';
import { EditInPatientRadiologyComponent } from './in-patient-radiology/edit-in-patient-radiology/edit-in-patient-radiology.component';
import { InPatientScheduleComponent } from './in-patient-schedule/in-patient-schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AppInPatientManagementRoutingtModule } from './app-in-patient-management.routing.module';
import { ManageInPatientComponent } from './manage-in-patient/manage-in-patient.component';
import { EditInPatientScheduleComponent } from './in-patient-schedule/edit-in-patient-schedule/edit-in-patient-schedule.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { InPatientHomeComponent } from './in-patient-home/in-patient-home.component';
import { PatientMtpComponent } from './patient-mtp/patient-mtp.component';
import { PatientMtpEditComponent } from './patient-mtp-edit/patient-mtp-edit.component';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  AppInPatientManagementRoutingtModule,
  TranslateModule,
  AppRichTextEditorModule
];

const components = [
  InPatientDoctorsMapComponent,
  EditInPatientDoctorMapComponent,
  InPatientLaboratoryMapComponent,
  EditInPatientLaboratoryMapComponent,
  InPatientRadiologyComponent,
  EditInPatientRadiologyComponent,
  InPatientScheduleComponent,
  EditInPatientScheduleComponent,
  ManageInPatientComponent,
  InPatientHomeComponent,
  PatientMtpComponent,
  PatientMtpEditComponent
];

@NgModule({
  declarations: components,
  imports: modules,
  exports: components
})
export class AppInPatientManagementModule {}
