export interface DiagnosisScheduleDetails {
  detailId: number;
  id: number | null;
  appointmentDate: string | null;
  startTime: string;
  endTime: string;
  isCompleted: boolean | null;
}
