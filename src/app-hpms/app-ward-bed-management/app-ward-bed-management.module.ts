import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalBlockComponent } from './hospital-block/hospital-block.component';
import { EditHospitalBlockComponent } from './hospital-block/edit-hospital-block/edit-hospital-block.component';
import { HospitalFloorComponent } from './hospital-floor/hospital-floor.component';
import { EditHospitalFloorComponent } from './hospital-floor/edit-hospital-floor/edit-hospital-floor.component';
import { EditBedComponent } from './bed/edit-bed/edit-bed.component';
import { WardComponent } from './ward/ward.component';
import { EditWardComponent } from './ward/edit-ward/edit-ward.component';
import { PatientBedMapComponent } from './patient-bed-map/patient-bed-map.component';
import { EditPatientBedMapComponent } from './patient-bed-map/edit-patient-bed-map/edit-patient-bed-map.component';
import { WardHomeComponent } from './ward-home/ward-home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AppWardBedManagementRoutingModule } from './app-ward-bed-management.routing.module';
import { OperationTheaterComponent } from './operation-theater/operation-theater.component';
import { BedCardComponent } from './bed/bed-card/bed-card.component';
import { EditOperationTheaterComponent } from './operation-theater/edit-operation-theater/edit-operation-theater.component';
import { WardRoomsHomeComponent } from './ward-rooms-home/ward-rooms-home.component';
import { AdmittedPatientsComponent } from './available-patients/admitted-patients/admitted-patients.component';
import { OpscheduledPatientsComponent } from './available-patients/opscheduled-patients/opscheduled-patients.component';
import { AvailablePatientsComponent } from './available-patients/available-patients.component';
import { PatientOperationTheaterMapComponent } from './patient-operation-theater-map/patient-operation-theater-map.component';
import { PatientOperationTheaterMapEditComponent } from './patient-operation-theater-map/patient-operation-theater-map-edit/patient-operation-theater-map-edit.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  AppWardBedManagementRoutingModule,
  TranslateModule,
  AppRichTextEditorModule
];

const components = [
  WardHomeComponent,
  HospitalBlockComponent,
  EditHospitalBlockComponent,
  HospitalFloorComponent,
  EditHospitalFloorComponent,
  EditBedComponent,
  WardComponent,
  EditWardComponent,
  PatientBedMapComponent,
  EditPatientBedMapComponent,
  OperationTheaterComponent,
  EditOperationTheaterComponent,
  BedCardComponent,
  WardRoomsHomeComponent,
  AvailablePatientsComponent,
  AdmittedPatientsComponent,
  OpscheduledPatientsComponent,
  PatientOperationTheaterMapComponent,
  PatientOperationTheaterMapEditComponent
];
@NgModule({
  declarations: components,
  imports: modules,
  exports: [
    PatientBedMapComponent,
    EditPatientBedMapComponent,
    PatientOperationTheaterMapComponent,
    PatientOperationTheaterMapEditComponent
  ]
})
export class AppWardBedManagementModule {}
