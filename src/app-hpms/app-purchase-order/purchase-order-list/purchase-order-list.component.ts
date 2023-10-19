import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { VendorManagementService } from 'app-hpms/app-admin/vendor-management/services/vendor-management.service';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { PurchaseOrderMaster } from './model/purchase-order-master.model';
import { Extension } from '@shared/extensions/extension';
import { concatMap, filter, tap } from 'rxjs/operators';
import { PurchaseOrderMasterConstant } from './constants/purchase-order-master.constant';
import { PurchaseOrderService } from './services/purchase-order.service';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { Router } from '@angular/router';
import { PurchaseEditDataService } from './services/purchase-edit-data.service';
@Component({
  selector: 'hpms-purchase-order-list',
  templateUrl: './purchase-order-list.component.html',
  styleUrls: ['./purchase-order-list.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseOrderListComponent extends BaseFields implements OnInit {
  allGridData: PurchaseOrderMaster[] = [];
  editData: PurchaseOrderMaster = <PurchaseOrderMaster>{};
  displayModal = false;
  selectedVendor: number = -1;
  allVendors: SelectModel[] = [];
  contextMenuItems: GridContextMenu[] = [];
  vendorKeys: AppSelectOptionKeys = { textField: 'text', valueField: 'value' };
  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private vendorManagementService: VendorManagementService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private router: Router,
    private purchaseEditDataService: PurchaseEditDataService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.PurchaseOrderMaster;
    this.defineGridConfig();
    this.loadVendors().subscribe();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as PurchaseOrderMaster;
    if (this.actionType === ContextMenuConstants.Ids.PoDetails) {
      debugger;
      this.purchaseEditDataService.vendorId = this.selectedVendor;
      this.purchaseEditDataService.poMaster = this.editData;
      this.router.navigate(['hpmsHospitalHome/purchaseOrder', this.editData.poid]);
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
    this.openDialog(false);
  }
  searchItems() {
    if (this.selectedVendor && this.selectedVendor > -1) {
      this.loadGrid();
    }
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <PurchaseOrderMaster>{};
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
    this.purchaseOrderService.getAll(this.selectedVendor).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  private loadVendors() {
    return this.vendorManagementService.getVendorList().pipe(
      tap(vendors => {
        this.allVendors = vendors;
      })
    );
  }
}
