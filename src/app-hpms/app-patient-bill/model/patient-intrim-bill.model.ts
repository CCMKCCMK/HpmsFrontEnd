export interface PatientIntrimBill {
  pbid: number;
  etid: number | null;
  entitytype?: string;
  patientid: number | null;
  bookingdate: string | null;
  billdate: string | null;
  quantity?: number;
  price?: number;
  amount?: number;
  bookingId?: number;
  discountAmount?: number;
  paidAmount?: number;
  taxAmount?: number;
  paymentStatus?: string;
}
