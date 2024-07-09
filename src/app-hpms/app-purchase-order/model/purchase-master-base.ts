export abstract class PurchaseMasterBase {
  poid: number;
  orderid: string;
  vendorid: number;
  vendorName?: string;
  orderdate: Date;
  item: string;
  comments: string;
  totalquantity?: number;
  subtotal?: number;
  tax?: number;
  taxPercent?: number;
  grandTotal?: number;
  shippingcharge?: number;
  othercharges?: number;
  freecount?: number;
  discountpercent?: number;
  discountvalue?: number;
  paymentAmount?: number;
}
