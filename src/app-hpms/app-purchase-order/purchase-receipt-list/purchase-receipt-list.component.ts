import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter, tap } from 'rxjs/operators';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { PurchaseReceiptMasterConstant } from './constants/purchase-receipt-master.constant';
import { PurchaseReceiptMaster } from './model/purchase-receipt-master.model';
import { PurchaseReceiptEditDataService } from './services/purchase-receipt-edit-data.service';
import { PurchaseReceiptService } from './services/purchase-receipt.service';
import { PurchaseOrderService } from '../purchase-order-list/services/purchase-order.service';
import { VendorDetails } from '../vendor-management/model/vendor-details.model';
import { VendorManagementService } from '../vendor-management/services/vendor-management.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-purchase-Receipt-list',
  templateUrl: './purchase-Receipt-list.component.html',
  styleUrls: ['./purchase-Receipt-list.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseReceiptListComponent extends BaseFields implements OnInit {
  allGridData: PurchaseReceiptMaster[] = [];
  editData: PurchaseReceiptMaster = <PurchaseReceiptMaster>{};
  displayModal = false;
  selectedVendor: number = -1;
  allVendors: SelectModel[] = [];
  contextMenuItems: GridContextMenu[] = [];
  selectedFilterDate: any;
  private _displayPoPayments = false;
  vendorDetails: VendorDetails = <VendorDetails>{};
  constructor(
    private purchaseReceiptService: PurchaseReceiptService,
    private purchaseOrderService: PurchaseOrderService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private helperService: HelperService,
    private vendorManagementService: VendorManagementService,
    private purchaseReceiptEditDataService: PurchaseReceiptEditDataService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.ItemDetailsContext;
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
    if (this.actionType === ContextMenuConstants.Ids.ItemDetails) {
      this.purchaseReceiptEditDataService.poMaster = this.editData;
      this.helperService.redirectToRouteWithParam([
        GlobalConstant.hpmsLayout + '/hpmsPurchase/purchaseReceipt',
        this.editData?.poid || 0,
        this.editData.vendorid
      ]);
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
    if (selectedRow.action === ContextMenuConstants.Ids.PaymentDetails) {
      this._displayPoPayments = false;
      this.vendorManagementService.get(this.editData?.vendorid).subscribe(vendorData => {
        this.vendorDetails = vendorData;
        setTimeout(() => {
          this._displayPoPayments = true;
        }, 500);
      });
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

  get displayPoPayments() {
    return this._displayPoPayments;
  }
  onModalClose($event) {
    this._displayPoPayments = false;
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
