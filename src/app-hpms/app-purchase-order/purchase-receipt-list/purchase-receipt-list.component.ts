import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter, tap } from 'rxjs/operators';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { Router } from '@angular/router';
import { PurchaseReceiptMasterConstant } from './constants/purchase-receipt-master.constant';
import { PurchaseReceiptMaster } from './model/purchase-receipt-master.model';
import { PurchaseReceiptEditDataService } from './services/purchase-receipt-edit-data.service';
import { PurchaseReceiptService } from './services/purchase-receipt.service';
import { PurchaseOrderService } from '../purchase-order-list/services/purchase-order.service';
@Component({
  selector: 'hpms-purchase-Receipt-list',
  templateUrl: './purchase-Receipt-list.component.html',
  styleUrls: ['./purchase-Receipt-list.component.scss']
})
export class PurchaseReceiptListComponent extends BaseFields implements OnInit {
  allGridData: PurchaseReceiptMaster[] = [];
  editData: PurchaseReceiptMaster = <PurchaseReceiptMaster>{};
  displayModal = false;
  selectedVendor: number = -1;
  allVendors: SelectModel[] = [];
  contextMenuItems: GridContextMenu[] = [];
  selectedFilterDate: any;
  vendorKeys: AppSelectOptionKeys = { textField: 'text', valueField: 'value' };
  constructor(
    private purchaseReceiptService: PurchaseReceiptService,
    private purchaseOrderService: PurchaseOrderService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private router: Router,
    private purchaseReceiptEditDataService: PurchaseReceiptEditDataService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.PurchaseOrderMaster;
    this.defineGridConfig();
  }
  filterDateChange($event) {
    this.selectedFilterDate = $event;
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as PurchaseReceiptMaster;
    if (this.actionType === ContextMenuConstants.Ids.PoDetails) {
      this.purchaseReceiptEditDataService.vendorId = this.editData.vendorid;
      this.purchaseReceiptEditDataService.poMaster = this.editData;
      this.router.navigate(['hpmsPurchase/purchaseReceipt', this.editData?.poid || 0]);
      return;
    }
    if (selectedRow.action === PurchaseReceiptMasterConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PurchaseReceiptMasterConstant.message.confirmation.deleteHeader,
          PurchaseReceiptMasterConstant.message.confirmation.message
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.purchaseReceiptService.delete(this.editData.poid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  searchItems() {
    if (this.selectedFilterDate) {
      this.loadGrid();
    }
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <PurchaseReceiptMaster>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
  private defineGridConfig() {
    this.purchaseReceiptService.getPurchaseMasterGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.purchaseOrderService.getItemsForReceipt(this.selectedFilterDate).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
