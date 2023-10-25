import { PurchaseReceiptDetails } from './purchase-receipt-details.model';

export interface PurchaseReceiptDetailsModalResponse {
  closeOnEdit: boolean;
  purchaseReceiptDetails: PurchaseReceiptDetails;
}
