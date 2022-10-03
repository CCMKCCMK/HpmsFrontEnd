export interface PatientBedMap {
  pbid: number;
  patientid: number | null;
  bookingid: number | null;
  bedid: number | null;
  occupieddate: string | null;
  usecustomecharge: boolean | null;
  chargeperday: number | null;
  vaccateddate: string | null;
  isvaccated: boolean | null;
}
