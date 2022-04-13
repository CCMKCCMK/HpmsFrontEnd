import { PatientIntrimBill } from './patient-intrim-bill.model';

export interface PatientIntrimBillPrint {
  patientId: number;
  patientName: string;
  contact: string;
  bookingId: number;
  billTotal: number;
  billDate: string;
  data: PatientIntrimBill[];
}
