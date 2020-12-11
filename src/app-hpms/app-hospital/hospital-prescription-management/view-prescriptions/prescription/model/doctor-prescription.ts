import { DoctorsPrescriptionDetail } from './doctors-prescription-detail';

export interface DoctorsPrescription {
  isEdit?: boolean;
  prescId: number;
  onlinePatientId?: number;
  doctorName: string;
  patientName: string;
  patientPhone: string;
  patientId: number;
  doctorId: number;
  consultingFee: number;
  createdDate: Date;
  nextVisit: Date;
  generalInstruction: string | null;
  doctorsPrescriptionDetails: DoctorsPrescriptionDetail[];
  allDrugs?: any[];
  allFrequency?: any[];
}
