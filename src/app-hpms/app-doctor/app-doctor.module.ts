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
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { DoctorHomeComponent } from './doctor-home/doctor-home.component';
import { ManageDoctorsComponent } from './manage-doctors/manage-doctors.component';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  AppDoctorRoutingModule,
  TranslateModule
];
const components = [
  DoctorManagementComponent,
  DoctorScheduleComponent,
  DoctorServiceMapComponent,
  DoctorHomeComponent,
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
