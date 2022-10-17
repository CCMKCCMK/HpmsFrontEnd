export interface InPatientMedicineSchedule {
  ipschid: number;
  ipnmapid: number | null;
  drugid: number | null;
  prescriptionid: number | null;
  schedulestarttime: string | null;
  medicinegiventime: string | null;
  ontime: boolean | null;
  overdue: boolean | null;
  esculateduser1: string;
  esculateduser2: string;
  esculateduser3: string;
  scheduleNotes: string;
}
