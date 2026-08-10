import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { MedicalBillService } from './services/medical-bill.service';
import { MedicalBillConstants } from './constants/medical-bill-constants';
import { MedicalBilling } from './model/medical-billing';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, delay, filter, tap } from 'rxjs/operators';
import { CommonSearch } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { DrugsService } from '../view-drugs/services/drugs.service';
import { Drugs } from '../view-drugs/drugs/model/drugs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';
import { MedicalBillPrintHelperService } from './services/medical-bill-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PermissionService } from 'app-hpms/services/permission.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { MedicalSalesDetailService } from './services/medical-sales-detail.service';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-view-medical-bills',
  templateUrl: './view-medical-bills.component.html',
  styleUrls: ['./view-medical-bills.component.scss'],
  providers: [MedicalBillService, PharmacyManagementService, MedicalBillPrintHelperService]
})
export class ViewMedicalBillsComponent extends BaseFields implements OnInit {
  @Input() fromBooking: boolean = true;
  @Input() set patientId(value: number) {
    if (value) {
      this._patientId = value;
      this.queryFilterAttribute = QueryFilterAttribute.patientid;
      this.filterValue = value.toString();
      this.initilize();
      this.loadMedicalBill();
    }
  }
  @Input() patientName: string;
  allGridData: MedicalBilling[] = [];
  editItem: MedicalBilling = <MedicalBilling>{};
  drug: Drugs = <Drugs>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  grandTotal: number;
  paidAmountTotal: number;
  private _showBill = false;
  private _showThermalPrint = false;
  private _patientId: number;
  private _thermalPrintData: ThermalPrintData;
  showAiSalesModal = false;

  toggleAiSalesModal() {
    this.showAiSalesModal = !this.showAiSalesModal;
  }
  constructor(
    private medicalBillService: MedicalBillService,
    private dateFieldHelperService: DateFieldHelperService,
    private confirmDialogService: ConfirmDialogService,
    private drugsService: DrugsService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private medicalBillPrintHelperService: MedicalBillPrintHelperService,
    private permissionService: PermissionService,
    private helperService: HelperService,
    private medicalSalesDetailService: MedicalSalesDetailService
  ) {
    super();
  }

  ngOnInit() {
    // if (this.fromBooking) {
    //   return;
    // }
    this.patientId = 0;
    this.loadFilters();
    this.initilize();
    this.loadByDate();
  }
  searchClick($event) {
    this.grandTotal = 0.0;
    this.paidAmountTotal = 0.0;
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadMedicalBill();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as MedicalBilling;
    this.editItem.isEdit = true;
    switch (selectedRow.action) {
      case MedicalBillConstants.action.delete:
        this.confirmDialogService
          .confirmDialog(MedicalBillConstants.message.confirmation.deletHeader, MedicalBillConstants.message.confirmation.deleteMessage)
          .pipe(
            filter(value => value),
            concatMap(() => this.medicalBillService.delete(this.editItem.billId))
          )
          .subscribe(() => this.loadByDate());
        break;
      case ContextMenuConstants.Ids.ViewPatientMedicalBilling:
        this.openPrintDialog(PrintAction.open);
        break;
      case ContextMenuConstants.Ids.DownloadFile:
        this.openPrintDialog(PrintAction.download);
        break;
      case ContextMenuConstants.Ids.ThermalPrint:
        this.openThermailPrint();
        break;
      default:
        this.openDialog(false);
        break;
    }
  }

  loadMedicalBill() {
    this.allGridData = [];
    this.medicalBillService.loadMedicalBills(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
      this.setGrandTotal();
    });
  }
  get enableEditContextMenu(): boolean {
    return !this.permissionService.isPatient;
  }
  get showThermalPrint(): boolean {
    return this._showThermalPrint;
  }
  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }
  openPrintDialog($event: PrintAction) {
    if (this.editItem.billId && this.editItem.billId > 0) {
      this.loadMedicalBillDetailById().subscribe(details => {
        this.editItem.medicalBillingDetails = details;
        this.medicalBillPrintHelperService.print(this.editItem, $event);
      });
    }
  }
  openThermailPrint() {
    this._showThermalPrint = false;
    this.loadMedicalBillDetailById()
      .pipe(
        tap(details => {
          this.editItem.medicalBillingDetails = details;
        }),
        concatMap(() => this.medicalBillPrintHelperService.getThermalPrint(this.editItem))
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._showThermalPrint = true;
      });
  }
  openDialog(isNew: boolean): void {
    if (isNew) {
      this.editItem = <MedicalBilling>{};
    }
    this.loadDrugs()
      .pipe(
        filter(response => response && response.length > 0),
        tap(response => {
          this.editItem.allDrugs = response;
          this.medicalSalesDetailService.medicalBillDetails = this.editItem;
        }),
        delay(300)
      )
      .subscribe(() => {
        this._showBill = this.fromBooking;
        if (!this.fromBooking) {
          this.helperService.redirectToRouteWithParam(['layout/billingHome/medicalBilling', this.editItem?.billId || 0]);
        }
      });
  }
  get patientId(): number {
    return this._patientId;
  }
  get isFromPatientDetails() {
    return Boolean(this._patientId) && this._patientId > 0;
  }
  get showBill(): boolean {
    return this._showBill;
  }
  onModalClose($event) {
    this._showBill = false;
    if ($event?.id === 'mbillModel') {
      this.loadByDate();
    }
    if ($event?.id === 'thermalPrintBillModel') {
      this._showThermalPrint = false;
    }
  }
  private initilize() {
    this.contextMenuItems = this.hpmsContextMenuService.MedicalBilling;
    this.defineGridConfig();
  }
  private loadMedicalBillDetailById() {
    return this.medicalBillService.loadDetailedItem(this.editItem.billId);
  }
  private loadByDate() {
    this.defineGridConfig();
    this.filterValue = this.dateFieldHelperService.formatDateValue(new Date());
    this.queryFilterAttribute = QueryFilterAttribute.createdDate;
    this.loadMedicalBill();
  }
  private loadFilters() {
    this.searchList = CommonSearch;
  }
  private setGrandTotal() {
    this.grandTotal = 0.0;
    this.paidAmountTotal = 0.0;
    if (this.allGridData?.length > 0) {
      this.grandTotal = this.allGridData.reduce((sum, element) => sum + (element?.billAmount || 0.0), 0.0);
      this.paidAmountTotal = this.allGridData.reduce((sum, element) => sum + (element?.paidAmount || 0.0), 0.0);
    }
  }
  private loadDrugs() {
    return this.drugsService.loadDrugsDdl();
  }

  private defineGridConfig() {
    this.medicalBillService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewBill.columnConfig;
      }
    });
  }
}
