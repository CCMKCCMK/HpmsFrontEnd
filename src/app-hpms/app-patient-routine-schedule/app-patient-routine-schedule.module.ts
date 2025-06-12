import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ScheduleCalendarComponent } from './schedule-calendar/schedule-calendar.component';
import { AppointmentService } from './service/appointment.service';
import { ClarityModule } from '@clr/angular';
import { SchedulerAppointmentFormComponent } from './scheduler-appointment-form/scheduler-appointment-form.component';
import { AppPatientRoutineScheduleRoutingModule } from './app-patient-routine-schedule-route.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppointmentDashboardComponent } from './appointment-dashboard/appointment-dashboard.component';
import { AllAppointmentsComponent } from './all-appointments/all-appointments.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';

@NgModule({
  declarations: [
    ScheduleCalendarComponent,
    SchedulerAppointmentFormComponent,
    AppointmentDashboardComponent,
    AppointmentListComponent,
    AllAppointmentsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CustomControlsModule,
    ClarityModule,
    AppPatientRoutineScheduleRoutingModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory })
  ],
  providers: [AppointmentService]
})
export class AppPatientRoutineScheduleModule {}
