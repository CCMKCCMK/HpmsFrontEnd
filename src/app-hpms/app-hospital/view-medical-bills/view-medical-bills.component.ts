import { Component, OnInit } from '@angular/core';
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
import { FieldHelperService } from '@shared/services/field-helper.service';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';
import { MedicalBillPrintHelperService } from './services/medical-bill-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';

@Component({
  selector: 'hpms-view-medical-bills',
  templateUrl: './view-medical-bills.component.html',
  styleUrls: ['./view-medical-bills.component.scss'],
  providers: [MedicalBillService, PharmacyManagementService, MedicalBillPrintHelperService]
})
export class ViewMedicalBillsComponent extends BaseFields implements OnInit {
  allGridData: MedicalBilling[] = [];
  editItem: MedicalBilling = <MedicalBilling>{};
  drug: Drugs = <Drugs>{};
  contextMenuItems = [];
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;
  grandTotal: number;
  private _showBill = false;
  private _showDrug = false;
  constructor(
    private medicalBillService: MedicalBillService,
    private fieldHelperService: FieldHelperService,
    private confirmDialogService: ConfirmDialogService,
    private drugsService: DrugsService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private medicalBillPrintHelperService: MedicalBillPrintHelperService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.MedicalBilling;
    this.loadFilters();
    this.defineGridConfig();
    this.loadByDate();
  }
  searchClick($event) {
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
    if (selectedRow.action === MedicalBillConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(MedicalBillConstants.message.confirmation.deletHeader, MedicalBillConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.medicalBillService.delete(this.editItem.billId))
        )
        .subscribe(() => this.loadByDate());
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.ViewPatientMedicalBilling) {
      this.openPrintDialog();
      return;
    }
    this.openDialog(false);
  }
  get showDrug() {
    return this._showDrug;
  }

  loadMedicalBill() {
    this.allGridData = [];
    this.medicalBillService.loadMedicalBills(this.queryFilterAttribute, this.filterValue).subscribe(req => {
      this.allGridData = req;
      this.setGrandTotal();
    });
  }
  openPrintDialog() {
    if (this.editItem.billId && this.editItem.billId > 0) {
      this.loadMedicalBillDetailById().subscribe(details => {
        this.editItem.medicalBillingDetails = details;
        this.medicalBillPrintHelperService.print(this.editItem, PrintAction.open);
      });
    }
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
          this._showBill = true;
        }),
        delay(300)
      )
      .subscribe();
  }
  openNewDrugDialog() {
    this._showDrug = false;
    setTimeout(() => {
      this._showDrug = true;
    }, 300);
  }
  get showTotal(): boolean {
    return this.queryFilterAttribute && this.queryFilterAttribute === QueryFilterAttribute.createdDate;
  }

  private defineGridConfig() {
    this.medicalBillService.getGridSettings().subscribe(success => {
      const config = success as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewBill.columnConfig;
      }
    });
  }
  get showBill() {
    return this._showBill;
  }

  onModalClose($event) {
    this._showBill = false;
    this._showDrug = false;
    if ($event?.id === 'mbillModel') {
      this.loadByDate();
    }
  }
  private loadMedicalBillDetailById() {
    return this.medicalBillService.loadDetailedItem(this.editItem.billId);
  }
  private loadByDate() {
    this.filterValue = this.fieldHelperService.formatDateValue(new Date());
    this.queryFilterAttribute = QueryFilterAttribute.createdDate;
    this.loadMedicalBill();
  }
  private loadFilters() {
    this.searchList = CommonSearch;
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
  private loadDrugs() {
    return this.drugsService.loadDrugsDdl();
  }
}
