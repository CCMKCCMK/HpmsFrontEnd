import { Injectable } from '@angular/core';
import { PurchaseOrderMaster } from '../model/purchase-order-master.model';

@Injectable({ providedIn: 'root' })
export class PurchaseEditDataService {
  private _poMaster: PurchaseOrderMaster;
  set poMaster(value: PurchaseOrderMaster) {
    this._poMaster = value;
  }
  get poMaster(): PurchaseOrderMaster {
    return this._poMaster;
  }
}
