import { InPatientMedicineSchedule } from './in-patient-medicine-schedule.model';

export interface InPatientNurseMap {
  ipnmapid: number;
  nurseid: string;
  patientid: number | null;
  bookingid: number | null;
  scheduletime: string | null;
  scheduledhours: number | null;
  workshift: number | null;
  schedulendtime: string | null;
  notes: string;
  patientName: string;
  nurseName: string;
  patientMedicineSchedules?: InPatientMedicineSchedule[];
}
