export interface PurchaseOrderMaster {
  poid: number;
  orderid: string;
  vendorid: number;
  orderdate: Date;
  item: string;
  comments: string;
  totalquantity?: number;
  subtotal?: number;
  tax?: number;
  shippingcharge?: number;
  othercharges?: number;
  freecount?: number;
  discountpercent?: number;
  discountvalue?: number;
}
