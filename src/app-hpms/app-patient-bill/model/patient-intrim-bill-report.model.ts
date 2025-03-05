export interface PatientIntrimBillReport {
  pbid: number;
  etid: number | null;
  patientid: number | null;
  patientName: string;
  entityTypeName: string;
  bookingdate: string | null;
  billdate: string | null;
  amount?: number;
  paymentStatus?: string;
}
