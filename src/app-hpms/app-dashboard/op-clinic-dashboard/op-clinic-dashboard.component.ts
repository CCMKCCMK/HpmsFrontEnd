import { Component, Input, OnInit } from '@angular/core';
import { NotifyOutPatientSchedule } from '../../app-in-patient-management/model/notify-out-patient-schedule';
import { HelperService } from '@shared/services/helper.service';
import { OutPatientScheduleService } from 'app-hpms/app-in-patient-management/out-patient-schedule/services/out-patient-schedule.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Component({
  selector: 'hpms-op-clinic-dashboard',
  templateUrl: './op-clinic-dashboard.component.html',
  styleUrls: ['./op-clinic-dashboard.component.scss'],
  providers: [OutPatientScheduleService]
})
export class OpClinicDashboardComponent implements OnInit {
  @Input() set filterDate(value: string) {
    this._dateValue = value;
    this.ngOnInit();
  }
  tileList: NotifyOutPatientSchedule[] = [];
  private _dateValue: string = new Date().toString();
  constructor(
    private outPatientScheduleService: OutPatientScheduleService,
    private helperService: HelperService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}

  ngOnInit(): void {
    this.outPatientScheduleService.getAllOutPatientForDashboard(this.filterDate, 5).subscribe(x => {
      this.tileList = x;
    });
  }
  get filterDate(): string {
    return this._dateValue;
  }
  getFormattedDate(notifyOutPatientSchedule: NotifyOutPatientSchedule) {
    return this.dateFieldHelperService.formatToDisplayDateValue(notifyOutPatientSchedule?.nextVisit);
  }
  openPatientDetails(notifyOutPatientSchedule: NotifyOutPatientSchedule) {
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientRegistration', notifyOutPatientSchedule?.patientid]);
  }
  openBookingDetails(notifyOutPatientSchedule: NotifyOutPatientSchedule) {
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientBooking', notifyOutPatientSchedule?.bookingid, false]);
  }
}
