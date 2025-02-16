export interface DiagnosisScheduleCharges {
  scId: number;
  scheduleId: number | null;
  duration: number | null;
  charge: number | null;
  description: string;
}
