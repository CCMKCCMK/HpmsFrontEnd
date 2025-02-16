export interface DiagnosisSchedule {
  id: number;
  patientId: number | null;
  diagnosisId: number | null;
  frequency: number | null;
  cycleCompleted: boolean | null;
  eventType: number | null;
}
