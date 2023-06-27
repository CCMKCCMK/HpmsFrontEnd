import { Component, OnInit } from '@angular/core';
import { GridContextMenu } from '@shared/custom-controls/model/grid-contex-menu.model';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { concatMap, tap } from 'rxjs/operators';
import { PurchaseOrderMasterConstant } from '../constants/purchase-order-master.constant';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { PurchaseOrderService } from '../services/purchase-order.service';

@Component({
  selector: 'hpms-purchase-order-detail-list',
  templateUrl: './purchase-order-detail-list.component.html',
  styleUrls: ['./purchase-order-detail-list.component.scss'],
  providers: [PurchaseOrderService]
})
export class PurchaseOrderDetailListComponent extends BaseFields implements OnInit {
  purchaseOrderDetailList: PurchaseOrderDetails[];
  purchaseOrderDetail: PurchaseOrderDetails;
  medicineToMove: Drugs = <Drugs>{};
  contextMenuItems: GridContextMenu[] = [];
  modalTitle: string;
  private _displayModal = false;
  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private hpmsContextMenuService: HpmsContextMenuService,

    private snackBarService: SnackBarService
  ) {
    super();
  }

  ngOnInit(): void {
    this.contextMenuItems = this.hpmsContextMenuService.PurchaseOrderMoveMedicine;
    this.defineGridConfig();
  }
  selectedItem($event) {
    this.filterValue = $event?.value;
  }
  searchItems() {
    this.loadMedicineFromPurchaseOrderDetails().subscribe();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.purchaseOrderDetail = selectedRow.data as PurchaseOrderDetails;
    this.mapPoDetailsToDrugs();
    this.setModalTitle(this.purchaseOrderDetail?.drugname);
    this._displayModal = true;
  }
  get displayModal() {
    return this._displayModal;
  }
  onModalClose($event) {
    this._displayModal = false;
  }
  private loadMedicineFromPurchaseOrderDetails() {
    return this.purchaseOrderService.getDetailsByMedicineName(this.filterValue).pipe(tap(data => (this.purchaseOrderDetailList = data)));
  }
  private defineGridConfig() {
    this.purchaseOrderService.getPurchaseOrderDetailsGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  moveMedicine() {
    if (!this.hasValidData) {
      return;
    }
    const postData = { drugs: [this.medicineToMove], purchaseOrderDetails: [this.purchaseOrderDetail] };
    this.purchaseOrderService
      .moveMedicineToPharmacy(postData)
      .pipe(concatMap(() => this.loadMedicineFromPurchaseOrderDetails()))
      .subscribe(() => {
        this._displayModal = false;
      });
  }
  private setModalTitle(medicineName: string) {
    this.modalTitle = 'Medicine ' + medicineName + ' will be moved to pharmacy';
  }
  private mapPoDetailsToDrugs() {
    this.medicineToMove.drugId = this.purchaseOrderDetail.drugid;
    this.medicineToMove.movedMedicine = this.purchaseOrderDetail?.quantity;
    this.medicineToMove.sellingPrice = this.purchaseOrderDetail?.mrp;
    this.medicineToMove.rackNumber = this.purchaseOrderDetail?.rackNumber;
  }
  private get hasValidData(): boolean {
    if (!this.medicineToMove.movedMedicine || this.medicineToMove.movedMedicine <= 0) {
      this.snackBarService.errorNotification('Medicine', PurchaseOrderMasterConstant.message.error.invalidMovedQuantity);
      return false;
    }
    if (!this.medicineToMove.rackNumber) {
      this.snackBarService.errorNotification('Medicine', PurchaseOrderMasterConstant.message.error.invalidRackNumber);
      return false;
    }
    return true;
  }
}
