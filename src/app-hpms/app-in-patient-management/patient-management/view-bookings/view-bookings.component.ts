import { Component, OnInit } from '@angular/core';
import { PatientBooking } from './online-booking/models/patient-booking';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BookingService } from './services/booking.service';
import { BookingConstants } from './constants/booking.constants';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, filter } from 'rxjs/operators';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { AppointmentStatus, FilterInterval, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { HpmsCalendar } from './booking-calendar/model/hpms-calendar.model';
import { BookingView } from './online-booking/models/booking-view.enum';
import { InPatientSearchFilters } from 'app-hpms/constants/query-filter.constant';
import { BookingStatus } from '@shared/constants/booking-status.enum';
import { PatientCardPrintHelperService } from '../patient-registration/services/patient-card.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { PatientAppointmentDetailService } from '../patient-appointment-detail.service';
import { DischargeBillValidationService } from './services/discharge-bill-validation.service';
import { HelperService } from '@shared/services/helper.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
@Component({
  selector: 'hpms-view-bookings',
  templateUrl: './view-bookings.component.html',
  styleUrls: ['./view-bookings.component.scss'],
  providers: [PatientCardPrintHelperService, DischargeBillValidationService]
})
export class ViewBookingsComponent extends BaseFields implements OnInit {
  allPatientDetails: PatientBooking[] = [];
  allInPatientDetails: PatientBooking[] = [];
  editPatient: PatientBooking = <PatientBooking>{};
  contextMenuItems = [];
  selectedAppointmentDate: string = '';
  bookingStatusList: string[] = [];
  selectedBookingStatusValue: string = AppointmentStatus.Confirmed;
  selectedDischargeDate: any;
  displayPrescription: boolean;
  private _openModalById: string = '';
  private bookingView: BookingView = BookingView.OP;
  private queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  private _thermalPrintData: ThermalPrintData;
  constructor(
    private bookingService: BookingService,
    private dateFieldHelperService: DateFieldHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService,
    private patientCardPrintHelperService: PatientCardPrintHelperService,
    private helperService: HelperService,
    private patientAppointmentDetailService: PatientAppointmentDetailService,
    private dischargeBillValidationService: DischargeBillValidationService
  ) {
    super();
  }

  ngOnInit() {
    this.bookingStatusList = this.bookingService.getBookingStatus(this.isInPatient);
    this.loadDefaults();
    this.loadPatientBooking();
  }
  get opOnlyFeature(): boolean {
    return this.helperService?.appGeneralSettings?.opOnlyFeature;
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this._thermalPrintData = null;
    this.actionType = selectedRow.action;
    this.editPatient = selectedRow.data as PatientBooking;
    this.OpenEvents();
  }

  get booKingDateValue() {
    let viewDate = '';
    const allPatientDetails = this.isInPatient ? this.allInPatientDetails : this.allPatientDetails;
    if (allPatientDetails?.length > 0) {
      viewDate = allPatientDetails[0].appointmentdate;
    }
    return viewDate;
  }
  loadPatientBooking() {
    if (!this.filterValue) {
      return;
    }
    if (this.isInPatient) {
      this.allInPatientDetails = [];
    } else {
      this.allPatientDetails = [];
    }
    this.bookingService.loadPatientList(this.queryFilterAttribute, this.filterValue, this.isInPatient).subscribe(response => {
      if (response) {
        const patientBookingList = response as PatientBooking[];
        if (this.isInPatient) {
          this.allInPatientDetails = patientBookingList;
        } else {
          this.allPatientDetails = patientBookingList;
        }
      }
    });
  }
  onPatientListLoad($event: PatientBooking[]) {
    if ($event?.length > 0) {
      this.allPatientDetails = $event;
      this.bookingView = BookingView.OP;
    }
  }
  openDialog(isNew: boolean): void {
    if (isNew) {
      this.editPatient = <PatientBooking>{ bookingid: 0 };
    }
    this.editPatient.isInPatient = this.isInPatient;
    this.patientAppointmentDetailService.patientAppointmentData = this.editPatient;
    const routeParam = this.editPatient?.bookingid.toString();
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientBooking', routeParam, this.isInPatient]);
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
  appointmentDateChange($event) {
    this.selectedAppointmentDate = $event;
  }
  get paitentId() {
    return this.editPatient?.patientid;
  }

  get displayUpdateBooking(): boolean {
    return this._openModalById == ContextMenuConstants.Ids.UpdatePatientBookingStatus;
  }
  get isInPatient(): boolean {
    return this.bookingView === BookingView.IP;
  }
  get displayDischargeDate(): boolean {
    return this.isInPatient && this.selectedBookingStatusValue === BookingStatus.Discharged;
  }
  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }

  get defaultSelectedFilterId() {
    return QueryFilterAttribute.mobileno;
  }
  get showThermalPrint() {
    return this._openModalById == ContextMenuConstants.Ids.ThermalPrint;
  }
  tabClick($event: BookingView) {
    this.bookingView = $event;
    this.loadDefaults();
  }
  dischargeDateChange($event) {
    this.selectedDischargeDate = $event;
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadPatientBooking();
  }
  private loadDefaults() {
    this.contextMenuItems = !this.isInPatient
      ? this.hpmsContextMenuService.PatientBooking?.filter(x => x.id !== ContextMenuConstants.Ids.View_EditDischargeBill)
      : this.hpmsContextMenuService.PatientBooking;
    //this.selectedAppointmentDate = this.filterValue;
    let filterList = InPatientSearchFilters;
    if (!this.isInPatient) {
      filterList = InPatientSearchFilters.filter(x => !(x.text.indexOf('Discharge') > -1));
    }
    this.searchList = filterList;
    this.defineGridConfig();
  }
  private OpenEvents() {
    this._openModalById = '';
    switch (this.actionType) {
      case BookingConstants.action.delete: {
        this.confirmDialogService
          .confirmDialog(
            BookingConstants.message.confirmation.deletePatientBookingHeader,
            BookingConstants.message.confirmation.deletePatientBookingMessage
          )
          .pipe(
            filter(value => value),
            concatMap(() => this.bookingService.deleteBooking(this.editPatient.bookingid))
          )
          .subscribe(() => this.loadPatientBooking());
        return;
      }
      case ContextMenuConstants.Ids.CreatePatientPrescription:
        this.displayPrescription = false;
        setTimeout(() => {
          this.displayPrescription = true;
        }, 500);
        break;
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
        if (this.isInPatient && this.bookingService.isPatientAlreadyDischarged(this.editPatient)) {
          break;
        }
        this.printToken();
        break;
      case ContextMenuConstants.Ids.View_EditDischargeBill:
        if (this.bookingService.isPatientAlreadyDischarged(this.editPatient)) {
          this.dischargeBillValidationService.redirectToDischargeBill(this.editPatient?.patientid, this.editPatient?.bookingid);
        }
        break;
    }
  }
  openHistoryDialog() {
    const routeParam = (this.paitentId || 0).toString();
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientHistory/', routeParam]);
  }
  private printToken() {
    this.patientCardPrintHelperService
      .printPatientToken(
        this.editPatient?.patientName,
        this.editPatient?.patientToken,
        this.dateFieldHelperService.formatDateValue(this.editPatient?.appointmentdate),
        this.editPatient?.doctortoconsult,
        this.editPatient?.consultingfee
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._openModalById = ContextMenuConstants.Ids.ThermalPrint;
      });
  }

  private openUpdateBookingStatus() {
    setTimeout(() => {
      this._openModalById = ContextMenuConstants.Ids.UpdatePatientBookingStatus;
    }, 300);
  }
  updatePatientBooking() {
    this.updateInPatientBookignStatus(this.editPatient);
    this.bookingService.saveAppointment(this.editPatient).subscribe(() => {
      this.updatePatientQueue();
      this._openModalById = '';
    });
  }

  private updateInPatientBookignStatus(patientBooking: PatientBooking) {
    if (this.isInPatient) {
      var bookingstatus = this.bookingService.getIpBookingStatus(
        this.selectedBookingStatusValue,
        this.selectedAppointmentDate,
        this.selectedDischargeDate
      );
      this.editPatient.dischargedate = this.selectedDischargeDate;
      patientBooking.bookingstatus = bookingstatus;
    }
  }
  private updatePatientQueue() {
    this.editPatient.bookingstatus = this.selectedBookingStatusValue;
    let itemIndex = -1;
    if (this.isInPatient) {
      itemIndex = this.allInPatientDetails.findIndex(item => item.bookingid === this.editPatient?.bookingid);
      this.allInPatientDetails[itemIndex] = this.editPatient;
    } else {
      itemIndex = this.allPatientDetails.findIndex(item => item.bookingid === this.editPatient?.bookingid);
      this.allPatientDetails[itemIndex] = this.editPatient;
    }
    this.selectedBookingStatusValue = AppointmentStatus.Confirmed;
  }
  private defineGridConfig() {
    this.bookingService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
