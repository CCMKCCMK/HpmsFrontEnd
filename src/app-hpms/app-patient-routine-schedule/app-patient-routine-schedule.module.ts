import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ScheduleCalendarComponent } from './schedule-calendar/schedule-calendar.component';
import { AppointmentService } from './service/appointment.service';
import { ClarityModule } from '@clr/angular';
import { SchedulerAppointmentFormComponent } from './scheduler-appointment-form/scheduler-appointment-form.component';

@NgModule({
  declarations: [ScheduleCalendarComponent, SchedulerAppointmentFormComponent],
  imports: [CommonModule, ClarityModule, CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory })],
  providers: [AppointmentService]
})
export class AppPatientRoutineScheduleModule {}
