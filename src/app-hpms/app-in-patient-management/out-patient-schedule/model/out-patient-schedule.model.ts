export interface OutPatientSchedule {
    opsid: number;
    patientid: number | null;
    bookingid: number | null;
    nextVisit: string | null;
    remainderInDays: number | null;
    summary: string;
}