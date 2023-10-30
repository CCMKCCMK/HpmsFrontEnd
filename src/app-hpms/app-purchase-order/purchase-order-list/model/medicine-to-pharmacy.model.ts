import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { PurchaseReceiptDetails } from 'app-hpms/app-purchase-order/purchase-receipt-list/model/purchase-receipt-details.model';

export interface MedicineToPharmacy {
  drugs: Drugs[];
  purchaseReceiptDetails: PurchaseReceiptDetails[];
}
