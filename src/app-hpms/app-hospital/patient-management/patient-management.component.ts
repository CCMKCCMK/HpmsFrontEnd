import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PatientRegistration } from './patient-registration/model/patient-registration.model';
import { PatientRegistrationService } from './patient-registration/services/patient-registration.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { concatMap, filter, first } from 'rxjs/operators';
import { PatientRegistrationConstants } from './patient-registration/constant/patient-registration.constant';
import { SearchListPatinet } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { QrCodeScannerSearchType, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientBooking } from './view-bookings/online-booking/models/patient-booking';

@Component({
  selector: 'hpms-patient-management',
  templateUrl: './patient-management.component.html',
  styleUrls: ['./patient-management.component.scss'],
  providers: [PatientRegistrationService]
})
export class PatientManagementComponent extends BaseFields implements OnInit {
  allGridData: PatientRegistration[] = [];
  allPatientCalendarView: PatientRegistration[] = [];
  editPatient: PatientRegistration = <PatientRegistration>{};
  patientBooking: PatientBooking = <PatientBooking>{};
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  contextMenuItems = [];
  private _patientId: number;
  private _showBooking = false;
  private _modalId = '';
  private _openScanner = false;
  private qrCodeScannerSearchType: QrCodeScannerSearchType = QrCodeScannerSearchType.PatientBooking;
  constructor(
    private patientRegistrationService: PatientRegistrationService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService
  ) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editPatient = selectedRow.data as PatientRegistration;
    this.OpenEvents();
  }

  searchItems($event) {
    this.queryFilter = $event?.id as QueryFilterAttribute;
    this.filterValue = $event?.value;
    this.loadPatientRegistration();
  }
  loadPatientRegistration() {
    this.allGridData = [];
    this.patientRegistrationService.getAll(this.queryFilter, this.filterValue).subscribe(response => {
      this.allGridData = response;
    });
  }
  get modalId() {
    return this._modalId;
  }
  openDialog(isNew) {
    if (isNew) {
      this.editPatient = <PatientRegistration>{};
    }
    this.openModal('patientRegister');
  }
  openBookingDialog() {
    this.patientBooking = <PatientBooking>{ patientid: this.editPatient.patientid };
    setTimeout(() => {
      this._showBooking = true;
    }, 300);
  }
  openHistoryDialog() {
    this._patientId = this.editPatient.patientid;
    this.openModal('patientHistory');
  }
  onModalClose($event) {
    this._modalId = '';
    if ($event?.id === 'patientRegister') {
      this.loadPatientRegistration();
    }
    this._showBooking = false;
  }

  get showBooking() {
    return this._showBooking;
  }
  get patientId() {
    return this._patientId;
  }
  get openScanner() {
    return this._openScanner;
  }
  OpenScanner($event: string) {
    this._openScanner = false;
    this.qrCodeScannerSearchType = QrCodeScannerSearchType[$event];
    setTimeout(() => {
      this._openScanner = true;
    }, 500);
  }
  scannedText($event) {
    if ($event) {
      const patientIds = $event.split(',');
      const patientId = patientIds.length > 0 ? parseInt(patientIds[0], 10) : -1;
      if (patientId > 0) {
        this.editPatient['patientid'] = patientId;
        this.scannerSearchOperation();
      }
    }
  }
  private scannerSearchOperation() {
    if (this.qrCodeScannerSearchType === QrCodeScannerSearchType.PatientBooking) {
      this.openBookingDialog();
      return;
    }
    if (this.qrCodeScannerSearchType === QrCodeScannerSearchType.PatientHistory) {
      this.openHistoryDialog();
    }
  }
  private defineGridConfig() {
    this.patientRegistrationService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private OpenEvents() {
    switch (this.actionType) {
      case PatientRegistrationConstants.action.delete: {
        this.confirmDialogService
          .confirmDialog(
            PatientRegistrationConstants.message.confirmation.deletePatientRegistrationHeader,
            PatientRegistrationConstants.message.confirmation.deletePatientRegistrationMessage
          )
          .pipe(
            filter(value => value),
            concatMap(() => this.patientRegistrationService.delete(this.editPatient.patientid))
          )
          .subscribe(() => this.loadPatientRegistration());
        return;
      }
      case PatientRegistrationConstants.action.edit:
        this.openDialog(false);
        break;
      case ContextMenuConstants.Ids.PatientBooking: {
        this.openBookingDialog();
        break;
      }
      case ContextMenuConstants.Ids.PatientHistory: {
        this.openHistoryDialog();
        break;
      }
    }
  }
  private loadDefaults() {
    this.contextMenuItems = this.hpmsContextMenuService.PatientRegistration;
    this.searchList = SearchListPatinet;
    this.defineGridConfig();
    this.loadPatientRegistration();
  }
  private openModal(modalId: string) {
    setTimeout(() => {
      this._modalId = modalId;
    }, 300);
  }
}
