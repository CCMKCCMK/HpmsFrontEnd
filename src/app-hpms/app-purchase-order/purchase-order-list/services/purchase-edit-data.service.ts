import { Injectable } from '@angular/core';
import { PurchaseOrderMaster } from '../model/purchase-order-master.model';

@Injectable({ providedIn: 'root' })
export class PurchaseEditDataService {
  private _vendorId: number;
  private _poMaster: PurchaseOrderMaster;
  set vendorId(value: number) {
    this._vendorId = value;
  }
  set poMaster(value: PurchaseOrderMaster) {
    this._poMaster = value;
  }
  get vendorId(): number {
    return this._vendorId;
  }
  get poMaster(): PurchaseOrderMaster {
    return this._poMaster;
  }
}
