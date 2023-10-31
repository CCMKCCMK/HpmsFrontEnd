export abstract class PurchaseDetailsBase {
  detailid: number;
  poid: number;
  drugid: number;
  batchno: string;
  drugname: string;
  orderdate: Date;
  manufacturedate: Date;
  expirydate: Date;
  isexpired?: boolean;
  quantity?: number;
  unitprice?: number;
  conversionfactor?: number;
  breakupprice?: number;
  mrp?: number;
  rackNumber: string;
  strength: string;
  dosagepower: string;
  freecount?: number;
  oldFreeCount?: number;
  discountpercent?: number;
  discountvalue?: number;
  gstPercent?: number;
  totalPrice?: number;
  gstValue?: number;
  amount?: number;
  isMovedToReceipt?: boolean;
}
