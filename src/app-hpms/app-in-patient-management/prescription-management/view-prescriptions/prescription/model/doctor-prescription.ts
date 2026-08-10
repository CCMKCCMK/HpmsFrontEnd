import { DoctorsPrescriptionDetail } from './doctors-prescription-detail';

export interface DoctorsPrescription {
  prescId: number;
  doctorName: string;
  patientName: string;
  patientPhone: string;
  patientId: number;
  consultingFee: number;
  createdDate: Date;
  generalInstruction: string | null;
  pr?: string;
  temprature?: string;
  bp?: string;
  spo2?: string;
  bookingid?: number;
  qualification?: string;
  regNo?: string;
  prescriptioName?: string;
  aIPrescriptionSummary?: string;
  doctorsPrescriptionDetails: DoctorsPrescriptionDetail[];
  allDrugs?: any[];
  allFrequency?: any[];
}
