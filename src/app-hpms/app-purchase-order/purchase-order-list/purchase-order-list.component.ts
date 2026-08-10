import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { VendorManagementService } from 'app-hpms/app-purchase-order/vendor-management/services/vendor-management.service';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { PurchaseOrderMaster } from './model/purchase-order-master.model';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter } from 'rxjs/operators';
import { PurchaseOrderMasterConstant } from './constants/purchase-order-master.constant';
import { PurchaseOrderService } from './services/purchase-order.service';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { PurchaseEditDataService } from './services/purchase-edit-data.service';
import { SearchListPurchaseOrderReceipt } from 'app-hpms/constants/query-filter.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { VendorDetails } from '../vendor-management/model/vendor-details.model';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-purchase-order-list',
  templateUrl: './purchase-order-list.component.html',
  styleUrls: ['./purchase-order-list.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseOrderListComponent extends BaseFields implements OnInit {
  allGridData: PurchaseOrderMaster[] = [];
  editData: PurchaseOrderMaster = <PurchaseOrderMaster>{};
  private _displayModal = false;
  selectedVendor: number = -1;
  contextMenuItems: GridContextMenu[] = [];
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  vendorDetails: VendorDetails = <VendorDetails>{};
  private _displayPoPayments = false;
  showAiSupplyChainModal = false;

  toggleAiSupplyChainModal() {
    this.showAiSupplyChainModal = !this.showAiSupplyChainModal;
  }
  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private helperService: HelperService,
    private purchaseEditDataService: PurchaseEditDataService,
    private vendorManagementService: VendorManagementService
  ) {
    super();
  }

  ngOnInit() {
    this.searchList = SearchListPurchaseOrderReceipt;
    this.contextMenuItems = this.hpmsContextMenuService.ItemDetailsContext;
    this.defineGridConfig();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as PurchaseOrderMaster;
    if (this.actionType === ContextMenuConstants.Ids.ItemDetails) {
      this.purchaseEditDataService.poMaster = this.editData;
      this.helperService.redirectToRouteWithParam([
        GlobalConstant.hpmsLayout + '/hpmsPurchase/purchaseOrder',
        this.editData?.poid || 0,
        this.editData.vendorid
      ]);
      return;
    }
    if (selectedRow.action === PurchaseOrderMasterConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PurchaseOrderMasterConstant.message.confirmation.deleteHeader,
          PurchaseOrderMasterConstant.message.confirmation.message
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.purchaseOrderService.delete(this.editData.poid))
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
  get displayPoPayments() {
    return this._displayPoPayments;
  }
  searchItems($event) {
    this.queryFilter = $event?.id as QueryFilterAttribute;
    this.filterValue = $event?.value;
    this.loadGrid();
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <PurchaseOrderMaster>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 150);
  }
  onModalClose($event) {
    this.displayModal = false;
    this._displayPoPayments = false;
    if ($event && ($event === true || $event.refresh)) {
      this.loadGrid();
    }
  }
  get displayModal(): boolean {
    return this._displayModal;
  }
  set displayModal(value: boolean) {
    this._displayModal = value;
  }
  OnSelectedVendorChange($event: SelectModel) {
    if ($event) {
      this.selectedVendor = $event.value;
    }
  }
  private defineGridConfig() {
    this.purchaseOrderService.getPurchaseOrderMasterGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.purchaseOrderService.getAll(this.queryFilter, this.filterValue).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
