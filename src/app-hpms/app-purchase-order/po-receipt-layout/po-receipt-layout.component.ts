import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PurchaseReceiptMaster } from '../purchase-receipt-list/model/purchase-receipt-master.model';

@Component({
  selector: 'hpms-po-receipt-layout',
  templateUrl: './po-receipt-layout.component.html',
  styleUrls: ['./po-receipt-layout.component.scss']
})
export class PoReceiptLayoutComponent {
  @Input() dataSource: PurchaseReceiptMaster = <PurchaseReceiptMaster>{};
  @Output() closeEdit = new EventEmitter<boolean>();
  onModalClose() {
    this.closeEdit.emit(true);
  }
  get enablePayment(): boolean {
    return this.dataSource?.poid > 0 && this.dataSource?.grandTotal > 0;
  }
}
