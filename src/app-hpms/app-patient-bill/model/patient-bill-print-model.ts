import { PatientIntrimBill } from './patient-intrim-bill.model';

export interface PatientBillPrintModel {
  patientId: number;
  patientName: string;
  contact: string;
  bookingId: number;
  billTotal: number;
  billDate: string;
  billNumber?: string;
  data: PatientIntrimBill[];
  paymentStatus?: string;
}
