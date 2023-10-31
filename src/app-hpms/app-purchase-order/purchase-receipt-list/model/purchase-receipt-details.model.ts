import { PurchaseDetailsBase } from 'app-hpms/app-purchase-order/model/purchase-details-base';

export interface PurchaseReceiptDetails extends PurchaseDetailsBase {
  purchaseOrderRefId?: number;
}
