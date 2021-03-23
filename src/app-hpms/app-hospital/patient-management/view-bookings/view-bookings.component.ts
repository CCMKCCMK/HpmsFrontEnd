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
import { DoctorsPrescription } from 'app-hpms/app-hospital/hospital-prescription-management/view-prescriptions/prescription/model/doctor-prescription';
import { LaboratoryBilling } from 'app-hpms/app-hospital/view-laboratory-bills/model/laboratory-billing';
import { MedicalBilling } from 'app-hpms/app-hospital/view-medical-bills/model/medical-billing';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { FieldHelperService } from '@shared/services/field-helper.service';
@Component({
  selector: 'hpms-view-bookings',
  templateUrl: './view-bookings.component.html',
  styleUrls: ['./view-bookings.component.scss'],
  providers: [BookingService]
})
export class ViewBookingsComponent extends BaseFields implements OnInit {
  allPatientDetails: PatientBooking[] = [];
  editPatient: PatientBooking = <PatientBooking>{};
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.appointmentDate;
  viewDate: Date;
  contextMenuItems = [];
  prescription: DoctorsPrescription = <DoctorsPrescription>{};
  medicalBillData: MedicalBilling = <MedicalBilling>{};
  labBillData: LaboratoryBilling = <LaboratoryBilling>{};
  selectedAppointmentDate: string = '';
  private _showPrescription = false;
  private _showMedicalBill = false;
  private _showLaboratoryBill = false;
  private _displayBooking = false;
  private _displayHistory = false;
  constructor(
    private bookingService: BookingService,
    private fieldHelperService: FieldHelperService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService
  ) {
    super();
  }

  ngOnInit() {
    const defaultValue = this.fieldHelperService.formatDateValue(new Date());
    this.loadDefaults(defaultValue);
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editPatient = selectedRow.data as PatientBooking;
    this.OpenEvents();
  }
  searchItems() {
    this.selectedAppointmentDate = this.fieldHelperService.formatDateValue(new Date(this.selectedAppointmentDate));
    this.loadPatientBooking();
  }
  loadPatientBooking() {
    this.allPatientDetails = [];
    this.viewDate = this.selectedAppointmentDate ? new Date(this.selectedAppointmentDate) : new Date();
    this.bookingService.loadPatientList(this.queryFilter, this.selectedAppointmentDate).subscribe(response => {
      if (response) {
        this.allPatientDetails = response as PatientBooking[];
      }
    });
  }
  openDialog(isNew: boolean): void {
    if (isNew) {
      this.editPatient = <PatientBooking>{};
    }
    this.openModal();
  }
  get showPrescription() {
    return this._showPrescription;
  }
  get showMedicalBill() {
    return this._showMedicalBill;
  }
  get showLaboratoryBill() {
    return this._showLaboratoryBill;
  }
  get paitentId() {
    return this.editPatient?.patientid;
  }
  get displayBooking(): boolean {
    return this._displayBooking;
  }
  get displayHistory(): boolean {
    return this._displayHistory;
  }
  onModalClose($event) {
    this._showMedicalBill = false;
    this._showPrescription = false;
    this._showLaboratoryBill = false;
    this._displayBooking = false;
    switch ($event?.id) {
      case 'patientBooking':
        this._displayBooking = false;
        this.ngOnInit();
        break;
      case 'mbillModel':
        this._showMedicalBill = false;
        break;
      case 'prescriptionModal':
        this._showPrescription = false;
        break;
      case 'lbillModel':
        this._showLaboratoryBill = false;
        break;
      case 'patientHistory':
        this._displayHistory = false;
        break;
    }
  }
  private loadDefaults(filterVaule) {
    this.contextMenuItems = this.hpmsContextMenuService.PatientBooking;
    this.selectedAppointmentDate = filterVaule;
    this.defineGridConfig();
    this.loadPatientBooking();
  }
  private OpenEvents() {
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
            this._showPrescription = true;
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
          this._showMedicalBill = true;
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
          this._showLaboratoryBill = true;
        }),
        delay(300)
      )
      .subscribe();
  }
  openHistoryDialog() {
    this._displayHistory = false;
    setTimeout(() => {
      this._displayHistory = true;
    }, 300);
  }

  private openModal() {
    setTimeout(() => {
      this._displayBooking = true;
    }, 300);
  }

  private defineGridConfig() {
    this.bookingService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
}
