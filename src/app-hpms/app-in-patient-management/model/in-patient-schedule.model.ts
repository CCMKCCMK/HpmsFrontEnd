export interface InPatientSchedule {
  ipsid: number;
  patientid: number | null;
  bookingid: number | null;
  admissiondate: string | null;
  diagnosis: number | null;
  summary: string;
  findinds: string;
  surgeryprocedure: string;
  dischargedate: string | null;
  isdischarged: boolean | null;
  predecitedbillamount: number | null;
  finalbillamount: number | null;
}
