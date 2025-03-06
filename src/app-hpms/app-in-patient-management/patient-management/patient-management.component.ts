import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PatientRegistration } from './patient-registration/model/patient-registration.model';
import { PatientRegistrationService } from './patient-registration/services/patient-registration.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { concatMap, filter } from 'rxjs/operators';
import { PatientRegistrationConstants } from './patient-registration/constant/patient-registration.constant';
import { SearchListPatinet } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { QrCodeConfig, QrCodeScannerType, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientBooking } from './view-bookings/online-booking/models/patient-booking';
import { QrScannerService } from '@shared/app-hpms-qr-code/services/qr-scanner.service';
import { QrScannerResult } from '@shared/app-hpms-qr-code/model/qr-scanner-result.model';
import { PatientCardPrintHelperService } from './patient-registration/services/patient-card.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-patient-management',
  templateUrl: './patient-management.component.html',
  styleUrls: ['./patient-management.component.scss'],
  providers: [PatientCardPrintHelperService]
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
  private qrCodeScannerSearchType: QrCodeScannerType = QrCodeScannerType.PatientBooking;
  constructor(
    private helperService: HelperService,
    private patientRegistrationService: PatientRegistrationService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService,
    private qrScannerService: QrScannerService,
    private patientCardPrintHelperService: PatientCardPrintHelperService
  ) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
    this.subscribeQrScannerResult();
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
  get defaultSelectedFilterId() {
    return QueryFilterAttribute.mobileno;
  }
  openDialog(isNew) {
    const patientId = isNew ? 0 : this.editPatient?.patientid;
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientRegistration', patientId]);
  }
  openBookingDialog(isInPatient) {
    this.patientBooking = <PatientBooking>{ patientid: this.editPatient?.patientid };
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientBooking', this.editPatient?.patientid, isInPatient]);
  }
  openHistoryDialog() {
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientHistory', this.editPatient?.patientid]);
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
    return this._patientId || 0;
  }
  get openScanner() {
    return this._openScanner;
  }
  OpenScanner($event: string) {
    this._openScanner = false;
    this.qrCodeScannerSearchType = QrCodeScannerType[$event];
    setTimeout(() => {
      this._openScanner = true;
    }, 500);
  }
  scannedText($event) {
    if ($event) {
      const patientIds = $event.split(',');
      const patientId = patientIds.length > 0 ? parseInt(patientIds[1], 10) : -1;
      if (patientId > 0) {
        this.editPatient['patientid'] = patientId;
        this.scannerSearchOperation();
      }
    }
  }
  DownloadCards() {
    this.patientCardPrintHelperService.printMultipleCard(this.allGridData, PrintAction.download);
  }
  private scannerSearchOperation() {
    if (this.qrCodeScannerSearchType === QrCodeScannerType.PatientBooking) {
      this.openBookingDialog(false);
      return;
    }
    if (this.qrCodeScannerSearchType === QrCodeScannerType.PatientHistory) {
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
        this.openBookingDialog(false);
        break;
      }
      case ContextMenuConstants.Ids.InPatientBooking: {
        this.openBookingDialog(true);
        break;
      }
      case ContextMenuConstants.Ids.PatientHistory: {
        this.openHistoryDialog();
        break;
      }
      case ContextMenuConstants.Ids.PatientCard: {
        this.downloadCard();
        break;
      }
    }
  }
  private loadDefaults() {
    const cntxtMenu = this.hpmsContextMenuService.PatientRegistration;
    this.contextMenuItems = this.helperService.appGeneralSettings?.opOnlyFeature
      ? cntxtMenu?.filter(x => x.id !== ContextMenuConstants.Ids.InPatientBooking)
      : cntxtMenu;
    this.searchList = SearchListPatinet;
    this.defineGridConfig();
    this.loadPatientRegistration();
  }
  private subscribeQrScannerResult() {
    this.qrScannerService
      .qrScannerResult()
      .pipe(filter((result: QrScannerResult) => result && result?.scannedText.indexOf(QrCodeConfig.qrCodePatientPrefix) > -1))
      .subscribe((result: QrScannerResult) => {
        if (result?.scannerType) {
          this.qrCodeScannerSearchType = QrCodeScannerType[result?.scannerType];
          this.scannedText(result?.scannedText);
        }
      });
  }
  private downloadCard() {
    this.patientCardPrintHelperService.printSingleCard(this.editPatient, PrintAction.download);
  }
}
