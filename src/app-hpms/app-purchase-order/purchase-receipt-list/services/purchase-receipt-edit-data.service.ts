import { Injectable } from '@angular/core';
import { PurchaseReceiptMaster } from '../model/purchase-receipt-master.model';

@Injectable({ providedIn: 'root' })
export class PurchaseReceiptEditDataService {
  private _poMaster: PurchaseReceiptMaster;
  set poMaster(value: PurchaseReceiptMaster) {
    this._poMaster = value;
  }
  get poMaster(): PurchaseReceiptMaster {
    return this._poMaster;
  }
}
