import { CalendarEvent, CalendarView } from 'angular-calendar';
import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../service/appointment.service';
import { generateRecurringDates } from '../service/recurrence.helper';
import { startOfDay } from 'date-fns';

@Component({
  selector: 'hpms-schedule-calendar',
  templateUrl: './schedule-calendar.component.html',
  styleUrls: ['./schedule-calendar.component.scss']
})
export class ScheduleCalendarComponent implements OnInit {
  view: CalendarView = CalendarView.Month;
  viewDate: Date = new Date();
  events: CalendarEvent[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments() {
    this.appointmentService.getAppointments().subscribe(appointments => {
      this.events = appointments.flatMap(appt => {
        const dates =
          appt.recurrenceType !== 'None'
            ? generateRecurringDates({
                startDate: appt.date,
                interval: appt.interval || 1,
                untilDate: appt.untilDate,
                recurrenceType: appt.recurrenceType
              })
            : [appt.date];

        return dates.map(date => ({
          title: `Appt @ ${appt.time}`,
          start: startOfDay(new Date(date)),
          allDay: true
        }));
      });
    });
  }
}
