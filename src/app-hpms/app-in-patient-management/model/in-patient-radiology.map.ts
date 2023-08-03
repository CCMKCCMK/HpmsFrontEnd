export interface InPatientRadiology {
  iprid: number;
  patientid: number | null;
  bookingid: number | null;
  reportname: string;
  findings: string;
  impressions: string;
  reportdate: string | null;
  isavailable: boolean | null;
}
