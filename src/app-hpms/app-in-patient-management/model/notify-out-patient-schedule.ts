export interface NotifyOutPatientSchedule {
  patientid: number | null;
  patientName: string;
  appointmentDate: string;
  bookingid: number | null;
  nextVisit: string | null;
  remainderInDays: number | null;
  summary: string;
}
