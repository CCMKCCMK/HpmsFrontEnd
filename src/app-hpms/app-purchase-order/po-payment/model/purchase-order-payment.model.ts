export interface PurchaseOrderPayment {
  paymentId: number;
  poId: number;
  paymentDate: string | null;
  paidAmount: number | null;
  description: string;
  uploadPath: string;
  capturedImages?: any[];
}
