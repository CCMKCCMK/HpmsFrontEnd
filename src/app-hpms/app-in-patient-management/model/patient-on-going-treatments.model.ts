export interface PatientOnGoingTreatments {
  id: number;
  patientId: number;
  treatmentId: number;
  treatmentName?: string;
  treatmentFrom: string | null;
  isActive?: boolean;
}
