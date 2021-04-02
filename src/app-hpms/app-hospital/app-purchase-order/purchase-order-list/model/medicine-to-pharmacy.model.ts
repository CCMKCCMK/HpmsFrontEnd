import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { PurchaseOrderDetails } from './purchase-order-details.model';

export interface MedicineToPharmacy {
  drugs: Drugs[];
  purchaseOrderDetails: PurchaseOrderDetails[];
}
