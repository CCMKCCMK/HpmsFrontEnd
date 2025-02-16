export interface UtilityServicesTransactions {
  id: number;
  serviceType: number | null;
  billDate: string | null;
  billAmount: number | null;
  dueDate: string | null;
  paymentDate: string | null;
  paymentMode: number | null;
  transactionReferenceNumber: string;
  paidAmount: number | null;
  paymentDetails: string;
  paymentResponse: string;
  isPaid: boolean | null;
  isFailed: boolean | null;
}
