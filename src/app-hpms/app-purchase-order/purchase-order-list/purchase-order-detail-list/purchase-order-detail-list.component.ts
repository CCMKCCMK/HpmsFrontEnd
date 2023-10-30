import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { tap } from 'rxjs/operators';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { PurchaseOrderService } from '../services/purchase-order.service';

@Component({
  selector: 'hpms-purchase-order-detail-list',
  templateUrl: './purchase-order-detail-list.component.html',
  styleUrls: ['./purchase-order-detail-list.component.scss']
})
export class PurchaseOrderDetailListComponent extends BaseFields implements OnInit {
  purchaseOrderDetailList: PurchaseOrderDetails[];
  purchaseOrderDetail: PurchaseOrderDetails;
  modalTitle: string;
  private _displayModal = false;
  constructor(private purchaseOrderService: PurchaseOrderService) {
    super();
  }

  ngOnInit(): void {
    this.defineGridConfig();
  }
  selectedItem($event) {
    this.filterValue = $event?.value;
  }
  searchItems() {
    this.loadMedicineFromPurchaseOrderDetails().subscribe();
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
}
