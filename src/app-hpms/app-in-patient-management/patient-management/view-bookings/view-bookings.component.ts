import { Component, OnInit } from '@angular/core';
import { PatientBooking } from './online-booking/models/patient-booking';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BookingService } from './services/booking.service';
import { BookingConstants } from './constants/booking.constants';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, delay, filter, tap } from 'rxjs/operators';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { forkJoin } from 'rxjs';
import { AppointmentStatus, FilterInterval, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { HpmsCalendar } from './booking-calendar/model/hpms-calendar.model';
import { BookingView } from './online-booking/models/booking-view.enum';
import { InPatientSearchFilters } from 'app-hpms/constants/query-filter.constant';
import { BookingStatus } from '@shared/constants/booking-status.enum';
import { LaboratoryBilling } from 'app-hpms/app-billing/view-laboratory-bills/model/laboratory-billing';
import { MedicalBilling } from 'app-hpms/app-billing/view-medical-bills/model/medical-billing';
import { DoctorsPrescription } from 'app-hpms/app-in-patient-management/hospital-prescription-management/view-prescriptions/prescription/model/doctor-prescription';
import { PatientCardPrintHelperService } from '../patient-registration/services/patient-card.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
@Component({
  selector: 'hpms-view-bookings',
  templateUrl: './view-bookings.component.html',
  styleUrls: ['./view-bookings.component.scss'],
  providers: [BookingService, PatientCardPrintHelperService]
})
export class ViewBookingsComponent extends BaseFields implements OnInit {
  allPatientDetails: PatientBooking[] = [];
  editPatient: PatientBooking = <PatientBooking>{};

  contextMenuItems = [];
  prescription: DoctorsPrescription = <DoctorsPrescription>{};
  medicalBillData: MedicalBilling = <MedicalBilling>{};
  labBillData: LaboratoryBilling = <LaboratoryBilling>{};
  selectedAppointmentDate: string = '';
  bookingStatusList: string[] = [];
  selectedBookingValue: string = AppointmentStatus.Confirmed;
  selectedDischargeDate: any;
  private _openModalById: string = '';
  private bookingView: BookingView = BookingView.OP;
  private queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  private _thermalPrintData: ThermalPrintData;
  constructor(
    private bookingService: BookingService,
    private fieldHelperService: FieldHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService,
    private patientCardPrintHelperService: PatientCardPrintHelperService
  ) {
    super();
  }

  ngOnInit() {
    this.filterValue = this.fieldHelperService.formatDateValue(new Date());
    this.bookingStatusList = this.bookingService.getBookingStatus(this.isInPatient);
    this.loadDefaults();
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
  searchItems() {
    this.queryFilterAttribute = QueryFilterAttribute.appointmentDate;
    this.filterValue = this.selectedAppointmentDate;
    this.loadPatientBooking();
  }
  loadPatientBooking() {
    this.allPatientDetails = [];
    if (!this.filterValue) {
      return;
    }
    this.bookingService.loadPatientList(this.queryFilterAttribute, this.filterValue, this.isInPatient).subscribe(response => {
      if (response) {
        this.allPatientDetails = response as PatientBooking[];
      }
    });
  }
  openDialog(isNew: boolean): void {
    if (isNew) {
      this.editPatient = <PatientBooking>{};
      this.editPatient.isInPatient = this.isInPatient;
    }
    this.openModal();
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
  get showPrescription() {
    return this._openModalById == ContextMenuConstants.Ids.CreatePatientPrescription;
  }
  get showMedicalBill() {
    return this._openModalById == ContextMenuConstants.Ids.CreatePatientMedicalBilling;
  }
  get showLaboratoryBill() {
    return this._openModalById == ContextMenuConstants.Ids.CreatePatientLaboratoryBilling;
  }
  get displayBooking(): boolean {
    return this._openModalById == ContextMenuConstants.Ids.PatientBooking;
  }
  get displayHistory(): boolean {
    return this._openModalById == ContextMenuConstants.Ids.PatientHistory;
  }
  get displayUpdateBooking(): boolean {
    return this._openModalById == ContextMenuConstants.Ids.UpdatePatientBookingStatus;
  }
  get isInPatient(): boolean {
    return this.bookingView === BookingView.IP;
  }
  get displayDischargeDate(): boolean {
    return this.isInPatient && this.selectedBookingValue === BookingStatus.Discharged;
  }
  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }
  get showThermalPrint() {
    return this._openModalById == ContextMenuConstants.Ids.ThermalPrint;
  }
  get showIntrimBill() {
    return this._openModalById == ContextMenuConstants.Ids.CreatePatientIntrimBill;
  }
  tabClick($event: BookingView) {
    this.bookingView = $event;
    //this.queryFilterAttribute = this.isInPatient ? QueryFilterAttribute.name : QueryFilterAttribute.appointmentDate;
    // this.filterValue = '';
    this.loadDefaults();
  }
  dischargeDateChange($event) {
    this.selectedDischargeDate = $event;
  }
  onModalClose($event) {
    switch ($event?.id) {
      case ContextMenuConstants.Ids.PatientBooking:
        this.refreshBookingOnModalClose();
        break;
    }
    this._openModalById = '';
  }
  onBookingModalClose($event) {
    this.refreshBookingOnModalClose();
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadPatientBooking();
  }
  private loadDefaults() {
    this.contextMenuItems = this.hpmsContextMenuService.PatientBooking;
    this.selectedAppointmentDate = this.filterValue;
    let filterList = InPatientSearchFilters;
    if (!this.isInPatient) {
      filterList = InPatientSearchFilters.filter(x => !(x.text.indexOf('Discharge') > -1));
    }
    this.searchList = filterList;
    this.defineGridConfig();
    this.loadPatientBooking();
  }

  private get isValidDischargeDate(): boolean {
    const isValidDischargeDate = this.bookingService.validateDischargeDate(
      this.selectedBookingValue,
      this.editPatient?.appointmentdate,
      this.selectedDischargeDate
    );
    return isValidDischargeDate;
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
      case BookingConstants.action.edit:
        this.openDialog(false);
        break;
      case ContextMenuConstants.Ids.CreatePatientPrescription:
        this.openPrescription();
        break;
      case ContextMenuConstants.Ids.CreatePatientMedicalBilling:
        this.openMedicalBill();
        break;
      case ContextMenuConstants.Ids.CreatePatientLaboratoryBilling:
        this.openLaboratoryBill();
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
      case ContextMenuConstants.Ids.CreatePatientIntrimBill:
        this.openIntrimBill();
        break;
    }
  }
  private openPrescription() {
    forkJoin([this.bookingService.getAllDrugs(), this.bookingService.getAllDrugFrequencies()])
      .pipe(
        tap(response => {
          if (response && response.length === 2) {
            this.prescription.allDrugs = response[0];
            this.prescription.allFrequency = response[1];
            this.prescription.patientId = this.editPatient?.patientid;
            this.prescription.bookingid = this.editPatient?.bookingid;
            this.prescription.doctorName = this.editPatient?.doctortoconsult;
            this._openModalById = ContextMenuConstants.Ids.CreatePatientPrescription;
          }
        }),
        delay(300)
      )
      .subscribe();
  }
  private openMedicalBill() {
    this.bookingService
      .getAllDrugs()
      .pipe(
        filter(response => response && response.length > 0),
        tap(response => {
          this.medicalBillData.allDrugs = response;
          this._openModalById = ContextMenuConstants.Ids.CreatePatientMedicalBilling;
        }),
        delay(300)
      )
      .subscribe();
  }
  private openLaboratoryBill() {
    this.bookingService
      .loadAllMedicalTestDdl()
      .pipe(
        filter(response => response && response.length > 0),
        tap(response => {
          this.labBillData.allTests = response;
          this.labBillData.laboratoryBillingDetails = [];
          this._openModalById = ContextMenuConstants.Ids.CreatePatientLaboratoryBilling;
        }),
        delay(300)
      )
      .subscribe();
  }
  openHistoryDialog() {
    this._openModalById = '';
    setTimeout(() => {
      this._openModalById = ContextMenuConstants.Ids.PatientHistory;
    }, 300);
  }
  private printToken() {
    this.patientCardPrintHelperService
      .printPatientToken(
        this.editPatient?.patientName,
        this.editPatient?.patientToken,
        this.fieldHelperService.formatDateValue(this.editPatient?.appointmentdate),
        this.editPatient?.doctortoconsult,
        this.editPatient?.consultingfee
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._openModalById = ContextMenuConstants.Ids.ThermalPrint;
      });
  }

  private openUpdateBookingStatus() {
    if (!this.isValidDischargeDate) {
      return;
    }
    this._openModalById = '';
    setTimeout(() => {
      this._openModalById = ContextMenuConstants.Ids.UpdatePatientBookingStatus;
    }, 300);
  }
  private openIntrimBill() {
    this._openModalById = '';
    setTimeout(() => {
      this._openModalById = ContextMenuConstants.Ids.CreatePatientIntrimBill;
    }, 300);
  }
  updatePatientBooking() {
    this.bookingService
      .updateBooking(this.editPatient?.bookingid, this.selectedBookingValue, this.editPatient?.patientName)
      .subscribe(() => {
        this.updatePatientQueue();
        this._openModalById = '';
      });
  }
  private updatePatientQueue() {
    this.editPatient.bookingstatus = this.selectedBookingValue;
    const itemIndex = this.allPatientDetails.findIndex(item => item.bookingid === this.editPatient?.bookingid);
    this.allPatientDetails[itemIndex] = this.editPatient;
    this.selectedBookingValue = AppointmentStatus.Confirmed;
  }
  private openModal() {
    setTimeout(() => {
      this._openModalById = ContextMenuConstants.Ids.PatientBooking;
    }, 300);
  }
  private refreshBookingOnModalClose() {
    this._openModalById = '';
    this.selectedAppointmentDate = this.fieldHelperService.formatDateValue(new Date());
    this.loadPatientBooking();
  }

  private defineGridConfig() {
    this.bookingService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
