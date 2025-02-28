export interface PatientOnGoingTreatments {
  id: number;
  patientId: number;
  treatmentId: number;
  treatmentFrom: string | null;
}
