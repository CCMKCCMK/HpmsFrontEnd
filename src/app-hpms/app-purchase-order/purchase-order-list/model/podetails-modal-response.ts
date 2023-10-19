import { PurchaseOrderDetails } from './purchase-order-details.model';

export interface PoDetailsModalResponse {
  closeOnEdit: boolean;
  purchaseOrderDetails: PurchaseOrderDetails;
}
