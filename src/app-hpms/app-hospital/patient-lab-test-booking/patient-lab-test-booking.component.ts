import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { AppointmentStatus, FilterInterval, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { concatMap, filter } from 'rxjs/operators';
import { HpmsCalendar } from '../../app-in-patient-management/patient-management/view-bookings/booking-calendar/model/hpms-calendar.model';
import { BookingConstants } from '../../app-in-patient-management/patient-management/view-bookings/constants/booking.constants';
import { PatientLabTestBooking } from './model/patient-lab-test-booking.model';
import { PatientLabTestBookingService } from './services/patient-lab-test-booking.service';
import { CommonSearch } from 'app-hpms/constants/query-filter.constant';
import { PatientCardPrintHelperService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-card.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Component({
  selector: 'hpms-patient-lab-test-booking',
  templateUrl: './patient-lab-test-booking.component.html',
  styleUrls: ['./patient-lab-test-booking.component.scss'],
  providers: [PatientLabTestBookingService, PatientCardPrintHelperService]
})
export class PatientLabTestBookingComponent extends BaseFields implements OnInit {
  allPatientLabTesting: PatientLabTestBooking[] = [];
  editPatientLabTesting: PatientLabTestBooking = <PatientLabTestBooking>{};
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  contextMenuItems = [];
  selectedAppointmentDate: string = '';
  bookingStatusList: string[] = [];
  selectedBookingValue: string = AppointmentStatus.Confirmed;
  private _displayBooking = false;
  private _displayHistory = false;
  private _displayUpdateBooking = false;
  private _showthermalPrint = false;
  private _thermalPrintData: ThermalPrintData;
  constructor(
    private patientLabTestBookingService: PatientLabTestBookingService,
    private dateFieldHelperService: DateFieldHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService,
    private patientCardPrintHelperService: PatientCardPrintHelperService
  ) {
    super();
  }

  ngOnInit() {
    const defaultValue = this.dateFieldHelperService.formatDateValue(new Date());
    this.bookingStatusList = this.patientLabTestBookingService.getLabBookingStatus();
    this.loadDefaults(defaultValue);
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editPatientLabTesting = selectedRow.data as PatientLabTestBooking;
    this.OpenEvents();
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadPatientBooking();
  }
  loadPatientBooking() {
    this.allPatientLabTesting = [];
    this.patientLabTestBookingService.loadPatientList(this.queryFilterAttribute, this.selectedAppointmentDate).subscribe(response => {
      if (response) {
        this.allPatientLabTesting = response as PatientLabTestBooking[];
      }
    });
  }
  openDialog(isNew: boolean): void {
    if (isNew) {
      this.editPatientLabTesting = <PatientLabTestBooking>{};
    }
    setTimeout(() => {
      this._displayBooking = true;
    }, 300);
  }
  bookingClick($event: HpmsCalendar) {
    this.selectedAppointmentDate = $event?.selectedDate;
    switch ($event.view) {
      case FilterInterval.Month:
        this.queryFilterAttribute = QueryFilterAttribute.monthly;
        break;
      case FilterInterval.Week:
        this.queryFilterAttribute = QueryFilterAttribute.weekly;
        break;
      case FilterInterval.Day:
        this.queryFilterAttribute = QueryFilterAttribute.appointmentDate;
        break;
    }
    this.loadPatientBooking();
  }

  onBookingModalClose($event) {
    this.refreshBookingOnModalClose();
  }
  private loadDefaults(filterVaule) {
    this.contextMenuItems = this.hpmsContextMenuService.PatientLaboratoryBooking;
    this.selectedAppointmentDate = filterVaule;
    this.searchList = CommonSearch.filter(x => x.id !== QueryFilterAttribute.mobileno);
    this.defineGridConfig();
    this.loadPatientBooking();
  }
  get paitentId() {
    return this.editPatientLabTesting?.patientid;
  }
  get displayBooking(): boolean {
    return this._displayBooking;
  }
  get displayUpdateBooking(): boolean {
    return this._displayUpdateBooking;
  }

  appointmentDateChange($event) {
    this.selectedAppointmentDate = $event;
  }
  updatePatientBooking() {
    this.patientLabTestBookingService.updateBooking(this.editPatientLabTesting?.bookingid, this.selectedBookingValue, '').subscribe(() => {
      this.updatePatientQueue();
      this._displayUpdateBooking = false;
    });
  }

  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }
  get showThermalPrint() {
    return this._showthermalPrint;
  }
  get displayHistory(): boolean {
    return this._displayHistory;
  }
  private printToken() {
    this.patientCardPrintHelperService
      .printPatientToken(
        this.editPatientLabTesting?.patientName,
        '',
        this.dateFieldHelperService.formatDateValue(this.editPatientLabTesting?.appointmentdate),
        this.editPatientLabTesting?.doctortoconsult,
        this.editPatientLabTesting?.testfee
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._showthermalPrint = true;
      });
  }
  private OpenEvents() {
    switch (this.actionType) {
      case BookingConstants.action.delete: {
        this.confirmDialogService
          .confirmDialog(
            GlobalMessageConstants.message.confirmation.deleteHeader,
            GlobalMessageConstants.message.confirmation.deleteMessage
          )
          .pipe(
            filter(value => value),
            concatMap(() => this.patientLabTestBookingService.deleteBooking(this.editPatientLabTesting.bookingid))
          )
          .subscribe(() => this.loadPatientBooking());
        return;
      }
      case BookingConstants.action.edit:
        this.openDialog(false);
        break;
      case ContextMenuConstants.Ids.PatientHistory:
        this.openHistoryDialog();
        break;
      case ContextMenuConstants.Ids.UpdatePatientBookingStatus:
        this.openUpdateBookingStatus();
        break;
      case ContextMenuConstants.Ids.ThermalPrint:
        this.printToken();
        break;
    }
  }

  onModalClose($event) {
    this.refreshBookingOnModalClose();
  }
  private updatePatientQueue() {
    this.editPatientLabTesting.bookingstatus = this.selectedBookingValue;
    const itemIndex = this.allPatientLabTesting.findIndex(item => item.bookingid === this.editPatientLabTesting?.bookingid);
    this.allPatientLabTesting[itemIndex] = this.editPatientLabTesting;
    this.selectedBookingValue = AppointmentStatus.Confirmed;
  }
  private refreshBookingOnModalClose() {
    this._displayBooking = false;
    this.selectedAppointmentDate = this.dateFieldHelperService.formatDateValue(new Date());
    this.loadPatientBooking();
  }
  private openUpdateBookingStatus() {
    this.selectedBookingValue = this.editPatientLabTesting?.bookingstatus;
    this._displayUpdateBooking = false;
    setTimeout(() => {
      this._displayUpdateBooking = true;
    }, 300);
  }
  openHistoryDialog() {
    this._displayHistory = false;
    setTimeout(() => {
      this._displayHistory = true;
    }, 300);
  }
  private defineGridConfig() {
    this.patientLabTestBookingService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
