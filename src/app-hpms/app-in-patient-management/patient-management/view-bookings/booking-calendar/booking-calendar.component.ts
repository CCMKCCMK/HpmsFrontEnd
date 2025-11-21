import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { startOfDay, isSameDay, isSameMonth } from 'date-fns';
import { Subject } from 'rxjs';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { PatientBooking } from '../online-booking/models/patient-booking';
import { HpmsCalendar } from './model/hpms-calendar.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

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
  templateUrl: './booking-calendar.component.html',
  styleUrls: ['./booking-calendar.component.scss']
})
export class BookingCalendarComponent {
  calendarView: CalendarView = CalendarView.Month;
  @Input() viewDate: Date;
  @Input() set dataSource(value: PatientBooking[]) {
    this._allPatientDetails = value;
    this.loadCalenderDetailsOnLoad();
  }
  @Output() bookingClick: EventEmitter<HpmsCalendar> = new EventEmitter();
  CalendarView = CalendarView;
  refreshCalendar: Subject<any> = new Subject();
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
  private selectedDate: any;
  private _allPatientDetails: PatientBooking[];

  constructor(private dateFieldHelperService: DateFieldHelperService) {}
  get allPatientDetails(): PatientBooking[] {
    return this._allPatientDetails || [];
  }
  get hasBooking(): boolean {
    return this.allPatientDetails?.length > 0;
  }
  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (this.viewDate && isSameMonth(date, this.viewDate)) {
      this.viewDate = date;
      if ((isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) || events.length === 0) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
    }
  }
  get calendarViewDate() {
    return this.viewDate ? this.viewDate : new Date();
  }

  set calendarViewDate(value) {
    if (value) {
      this.viewDate = value;
    }
  }
  parsePatientDetails() {
    if (this.allPatientDetails?.length > 0) {
      for (let index = 0; index < this.allPatientDetails.length; index++) {
        const appointmentDate = this.dateFieldHelperService.formatDateValue(this.allPatientDetails[index].appointmentdate);
        const title = this.allPatientDetails[index].patientName + ' booked appointment on ' + appointmentDate;
        this.events.push({
          id: this.allPatientDetails[index].bookingid,
          start: startOfDay(appointmentDate),
          end: appointmentDate,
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

  handleEvent(action: string, event: CalendarEvent): void {}
  //Fires during Month/Week/Day Click
  setView(view: CalendarView) {
    this.calendarView = view;
    this.bookingClick.emit({ view: this.calendarView, selectedDate: this.selectedDate });
  }
  //Fires during Previous/Today/ Next click
  closeOpenMonthViewDay($event) {
    this.selectedDate = this.dateFieldHelperService.formatDateValue(new Date($event));
    this.activeDayIsOpen = false;
    this.bookingClick.emit({ view: this.calendarView, selectedDate: this.selectedDate });
  }
  private loadCalenderDetailsOnLoad(): void {
    this.selectedDate = this.viewDate;
    this.parsePatientDetails();
  }
}
