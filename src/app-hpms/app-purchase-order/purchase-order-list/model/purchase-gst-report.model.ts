export interface PurchaseGstReport {
  orderId: string;
  itemName: string;
  batchNo: string;
  expiryDate: string;
  quantity: number;
  vendorName: string;
  contact: string;
  orderDate: string;
  price: number;
  cGST: number;
  sGST: number;
}
