import { VendorDetails } from 'app-hpms/app-purchase-order/vendor-management/model/vendor-details.model';
import { PurchaseOrderPayment } from './purchase-order-payment.model';
import { PurchaseOrderMaster } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-master.model';

export interface POPaymentPrint {
  purchaseOrderPayments: PurchaseOrderPayment[];
  vendorDetails: VendorDetails;
  purchaseOrderMaster: PurchaseOrderMaster;
}
