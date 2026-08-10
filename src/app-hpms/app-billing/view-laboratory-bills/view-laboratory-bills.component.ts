import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { LaboratoryBillsConstants } from './constants/laboratory-bills-constants';
import { LaboratoryBillsService } from './services/laboratory-bills.service';
import { LaboratoryBilling } from './model/laboratory-billing';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, delay, filter, tap } from 'rxjs/operators';
import { CommonSearch } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { Extension } from '@shared/extensions/extension';
import { LabMedicalTests } from '../view-medical-tests/model/lab-medical-tests';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { LaboratoryBillPrintHelperService } from './services/laboratory-bill-print-helper.service';
import { LabManagementService } from 'app-hpms/app-admin/laboratory-management/services/laboratory-management.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PermissionService } from 'app-hpms/services/permission.service';
import { PdfHelperService } from 'app-hpms/app-hospital/htmlt-pdf/pdf-helper.service';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';

@Component({
  selector: 'hpms-view-laboratory-bills',
  templateUrl: './view-laboratory-bills.component.html',
  styleUrls: ['./view-laboratory-bills.component.scss'],
  providers: [LaboratoryBillsService, LaboratoryBillPrintHelperService, LabManagementService]
})
export class ViewLaboratoryBillsComponent extends BaseFields implements OnInit {
  @Input() fromBooking: Boolean = false;
  @Input() set patientId(value: number) {
    if (value) {
      this._patientId = value;
      this.queryFilterAttribute = QueryFilterAttribute.patientid;
      this.filterValue = value.toString();
      this.initilize();
      this.loadLaboratoryBill();
    }
  }

  @Input() patientName: string;
  allGridData: LaboratoryBilling[] = [];
  editItem: LaboratoryBilling = <LaboratoryBilling>{};
  test: LabMedicalTests = <LabMedicalTests>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  grandTotal: number;
  private _showBill = false;
  private _showMedicalTest = false;
  private _patientId: number;
  private _showThermalPrint = false;
  private _thermalPrintData: ThermalPrintData;
  showAiSalesModal = false;

  toggleAiSalesModal() {
    this.showAiSalesModal = !this.showAiSalesModal;
  }
  constructor(
    private laboratoryBillsService: LaboratoryBillsService,
    private dateFieldHelperService: DateFieldHelperService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private pdfHelperService: PdfHelperService,
    private laboratoryBillPrintHelperService: LaboratoryBillPrintHelperService,
    private permissionService: PermissionService
  ) {
    super();
  }

  ngOnInit() {
    if (this.fromBooking) {
      return;
    }
    this.loadFilters();
    this.initilize();
    this.loadByDate();
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadLaboratoryBill();
  }
  get showMedicalTest() {
    return this._showMedicalTest;
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as LaboratoryBilling;
    this.editItem.isEdit = true;
    switch (selectedRow.action) {
      case LaboratoryBillsConstants.action.delete:
        this.confirmDialogService
          .confirmDialog(
            LaboratoryBillsConstants.message.confirmation.deleteHeader,
            LaboratoryBillsConstants.message.confirmation.deleteMessage
          )
          .pipe(
            filter(value => value),
            concatMap(() => this.laboratoryBillsService.delete(this.editItem.billId))
          )
          .subscribe(() => this.loadByDate());
        break;
      case ContextMenuConstants.Ids.ViewPatientLaboratoryBilling:
        this.openBillPrintDialog(PrintAction.open);
        break;
      case ContextMenuConstants.Ids.DownloadFile:
        this.openBillPrintDialog(PrintAction.download);
        break;
      case ContextMenuConstants.Ids.PrintPatientLaboratoryReport:
        this.openReportPrintDialog();
        break;
      case ContextMenuConstants.Ids.ThermalPrint:
        this.openThermailPrint();
        break;
      default:
        this.openDialog(false);
        break;
    }
  }

  openThermailPrint() {
    this._showThermalPrint = false;
    this.loadLabBillDetailById()
      .pipe(
        tap(details => {
          this.editItem.laboratoryBillingDetails = details;
        }),
        concatMap(() => this.laboratoryBillPrintHelperService.getThermalPrint(this.editItem))
      )
      .subscribe(data => {
        this._thermalPrintData = data;
        this._showThermalPrint = true;
      });
  }
  loadLaboratoryBill() {
    this.allGridData = [];
    this.laboratoryBillsService.loadLaboratoryBills(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
      this.setGrandTotal();
    });
  }
  openBillPrintDialog($event: PrintAction) {
    if (this.editItem.billId && this.editItem.billId > 0) {
      this.loadLabBillDetailById().subscribe(detail => {
        this.editItem.laboratoryBillingDetails = detail;
        this.laboratoryBillPrintHelperService.print(this.editItem, $event);
      });
      return;
    }
  }
  openReportPrintDialog() {
    if (this.editItem.billId && this.editItem.billId > 0) {
      this.pdfHelperService.openLaboratoryReport(this.editItem.billId).subscribe();
      return;
    }
  }
  openDialog(isNew: boolean): void {
    this._showMedicalTest = false;
    if (isNew) {
      this.editItem = <LaboratoryBilling>{};
    }
    this.loadMedicalTests()
      .pipe(
        filter(response => Extension.isValidObject(response)),
        tap(response => {
          this.editItem.allTests = response;
          this._showBill = true;
        }),
        delay(300)
      )
      .subscribe();
  }
  OpenNewTest() {
    this._showMedicalTest = true;
  }
  get showBill() {
    return this._showBill;
  }

  get labBillData() {
    return this.editItem;
  }
  get patientId(): number {
    return this._patientId;
  }
  get isFromPatientDetails() {
    return Boolean(this._patientId) && this._patientId > 0;
  }

  get showThermalPrint(): boolean {
    return this._showThermalPrint;
  }
  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }
  get enableEditContextMenu(): boolean {
    return !this.permissionService.isPatient;
  }
  onModalClose($event) {
    this._showMedicalTest = false;
    this._showBill = false;
    if ($event?.id === 'billModel') {
      this.loadByDate();
    }
  }
  private loadLabBillDetailById() {
    return this.laboratoryBillsService.loadDetailedItem(this.editItem.billId);
  }
  private loadFilters() {
    this.searchList = CommonSearch;
  }
  private loadByDate() {
    this.queryFilterAttribute = QueryFilterAttribute.createdDate;
    this.filterValue = this.dateFieldHelperService.formatDateValue(new Date());
    this.loadLaboratoryBill();
  }
  private setGrandTotal() {
    if (this.allGridData?.length > 0) {
      let total = 0.0;

      this.allGridData.forEach(element => {
        total += element?.billAmount || 0.0;
      });
      this.grandTotal = total;
    }
  }
  private loadMedicalTests() {
    return this.laboratoryBillsService.loadAllMedicalTestDdl();
  }

  private defineGridConfig() {
    this.laboratoryBillsService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewBill.columnConfig;
      }
    });
  }
  private initilize() {
    this.contextMenuItems = this.hpmsContextMenuService.LaboratoryBilling;
    this.defineGridConfig();
  }
}
