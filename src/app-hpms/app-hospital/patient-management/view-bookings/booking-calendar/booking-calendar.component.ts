import { Component, ChangeDetectionStrategy, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { startOfDay, isSameDay, isSameMonth } from 'date-fns';
import { Subject } from 'rxjs';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { formatDate } from '@angular/common';

const colors: any = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3'
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF'
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA'
  }
};

@Component({
  selector: 'hpms-booking-calendar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './booking-calendar.component.html',
  styleUrls: ['./booking-calendar.component.scss']
})
export class BookingCalendarComponent implements OnInit {
  view: CalendarView = CalendarView.Month;
  @Input()
  allPatientDetails: PatientBooking[];
  @Input()
  viewDate: Date;
  @Output() bookingClick: EventEmitter<any> = new EventEmitter();
  CalendarView = CalendarView;
  refresh: Subject<any> = new Subject();
  actions: CalendarEventAction[] = [
    {
      label: '',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.handleEvent('Edited', event);
      }
    }
  ];
  events: CalendarEvent[] = [];

  activeDayIsOpen = false;
  ngOnInit(): void {
    this.parsePatientDetails();
  }

  constructor() {}

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
      this.viewDate = date;
      if ((isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) || events.length === 0) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
    }
  }
  parsePatientDetails() {
    if (this.allPatientDetails && this.allPatientDetails.length > 0) {
      for (let index = 0; index < this.allPatientDetails.length; index++) {
        const appDate = new Date(Date.parse(this.allPatientDetails[index].appointmentdate));
        const title = this.allPatientDetails[index].patientName + ' booked appointment on ' + this.allPatientDetails[index].appointmentdate;
        const formatedDateValue = formatDate(appDate, 'dd/MM/yyyy', 'en-US');
        this.events.push({
          id: this.allPatientDetails[index].bookingid,
          start: startOfDay(formatedDateValue),
          end: appDate,
          title: title,
          color: colors.blue,
          actions: this.actions
        });
      }
    }
  }
  eventTimesChanged({ event, newStart, newEnd }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map(iEvent => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd
        };
      }
      return iEvent;
    });
  }

  handleEvent(action: string, event: CalendarEvent): void {
    this.bookingClick.emit(event.id);
  }
  setView(view: CalendarView) {
    this.view = view;
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }
}
