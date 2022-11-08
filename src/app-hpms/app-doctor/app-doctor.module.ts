import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorManagementComponent } from './doctor-management/doctor-management.component';
import { EditDoctorComponent } from './doctor-management/edit-doctor/edit-doctor.component';
import { DoctorScheduleComponent } from './doctor-schedule/doctor-schedule.component';
import { EditDoctorScheduleComponent } from './doctor-schedule/edit-doctor-schedule/edit-doctor-schedule.component';
import { DoctorServiceMapComponent } from './doctor-service-map/doctor-service-map.component';
import { EditDoctorServiceMapComponent } from './doctor-service-map/edit-doctor-service-map/edit-doctor-service-map.component';
import { AppDoctorRoutingModule } from './app-doctor.routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { ManageDoctorsComponent } from './manage-doctors/manage-doctors.component';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  TranslateModule,
  AppDoctorRoutingModule,
  AppJqUiWidgetsModule
];
const components = [
  DoctorManagementComponent,
  DoctorScheduleComponent,
  DoctorServiceMapComponent,
  DoctorManagementComponent,
  EditDoctorComponent,
  DoctorScheduleComponent,
  EditDoctorScheduleComponent,
  EditDoctorServiceMapComponent,
  ManageDoctorsComponent
];
@NgModule({
  declarations: components,
  imports: [modules]
})
export class AppDoctorModule {}
