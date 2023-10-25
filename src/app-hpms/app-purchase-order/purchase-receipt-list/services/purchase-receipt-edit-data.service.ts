import { Injectable } from '@angular/core';
import { PurchaseReceiptMaster } from '../model/purchase-receipt-master.model';

@Injectable({ providedIn: 'root' })
export class PurchaseReceiptEditDataService {
  private _vendorId: number;
  private _poMaster: PurchaseReceiptMaster;
  set vendorId(value: number) {
    this._vendorId = value;
  }
  set poMaster(value: PurchaseReceiptMaster) {
    this._poMaster = value;
  }
  get vendorId(): number {
    return this._vendorId;
  }
  get poMaster(): PurchaseReceiptMaster {
    return this._poMaster;
  }
}
