import { Component, OnInit, OnDestroy } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { LaboratoryBillsConstants } from './constants/laboratory-bills-constants';
import { LaboratoryBillsService } from './services/laboratory-bills.service';
import { LaboratoryBilling } from './model/laboratory-billing';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, delay, filter, tap } from 'rxjs/operators';
import { CommonSearch } from 'app-hpms/constants/query-filter.constant';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { PdfHelperService } from '../htmlt-pdf/pdf-helper.service';
import { Extension } from '@shared/extensions/extension';
import { LabMedicalTests } from '../view-medical-tests/model/lab-medical-tests';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { LaboratoryBillPrintHelperService } from './services/laboratory-bill-print-helper.service';
import { LabManagementService } from 'app-hpms/app-admin/laboratory-management/services/laboratory-management.service';
import { PrintAction } from '@reusables/printables/constants/print-action';

@Component({
  selector: 'hpms-view-laboratory-bills',
  templateUrl: './view-laboratory-bills.component.html',
  styleUrls: ['./view-laboratory-bills.component.scss'],
  providers: [LaboratoryBillsService, LaboratoryBillPrintHelperService, LabManagementService]
})
export class ViewLaboratoryBillsComponent extends BaseFields implements OnInit {
  allGridData: LaboratoryBilling[] = [];
  editItem: LaboratoryBilling = <LaboratoryBilling>{};
  test: LabMedicalTests = <LabMedicalTests>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  grandTotal: number;
  private _showBill = false;
  private _showMedicalTest = false;
  constructor(
    private laboratoryBillsService: LaboratoryBillsService,
    private fieldHelperService: FieldHelperService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private pdfHelperService: PdfHelperService,
    private laboratoryBillPrintHelperService: LaboratoryBillPrintHelperService
  ) {
    super();
  }

  ngOnInit() {
    this.loadFilters();
    this.contextMenuItems = this.hpmsContextMenuService.LaboratoryBilling;
    this.defineGridConfig();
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
    if (selectedRow.action === LaboratoryBillsConstants.action.delete) {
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
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.ViewPatientLaboratoryBilling) {
      this.openBillPrintDialog();
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.PrintPatientLaboratoryReport) {
      this.openReportPrintDialog();
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.laboratoryBillsService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewBill.columnConfig;
      }
    });
  }
  loadLaboratoryBill() {
    this.allGridData = [];
    this.laboratoryBillsService.loadLaboratoryBills(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
      this.setGrandTotal();
    });
  }
  openBillPrintDialog() {
    if (this.editItem.billId && this.editItem.billId > 0) {
      this.loadLabBillDetailById().subscribe(detail => {
        this.editItem.laboratoryBillingDetails = detail;
        this.laboratoryBillPrintHelperService.print(this.editItem, PrintAction.open);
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

  get showTotal(): boolean {
    return this.queryFilterAttribute && this.queryFilterAttribute === QueryFilterAttribute.createdDate;
  }

  get labBillData() {
    return this.editItem;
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
    this.filterValue = this.fieldHelperService.formatDateValue(new Date());
    this.loadLaboratoryBill();
  }
  private setGrandTotal() {
    if (this.showTotal && this.allGridData && this.allGridData.length > 0) {
      let total = 0.0;

      this.allGridData.forEach(element => {
        total += element.billAmount || 0.0;
      });
      this.grandTotal = total;
    }
  }
  private loadMedicalTests() {
    return this.laboratoryBillsService.loadAllMedicalTestDdl();
  }
}
