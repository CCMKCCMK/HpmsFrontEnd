export interface DischargeBillMaster {
  id: number;
  patientId: number | null;
  patientName?: string;
  bookingId: number | null;
  insuranceProvider: string;
  insuranceProviderContact: string;
  insuranceRefNumber: string;
  insuranceTransactionId: string;
  billNumber: string;
  billDate: string | null;
  admissionDate: string | null;
  dischargeDate: string | null;
  billAmount: number | null;
  paidAmount: number | null;
  transactionRef: string;
  insuranceAmount: number | null;
  discountPercent: number | null;
  discountAmount: number | null;
  billAmountWithDiscount: number | null;
}
