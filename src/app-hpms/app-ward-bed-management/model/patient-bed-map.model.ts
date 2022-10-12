export interface PatientBedMap {
  pbid: number;
  patientid: number | null;
  patientName?: string;
  bedName?: string;
  wardName?: string;
  floorName?: string;
  blockName?: string;
  bedid: number | null;
  bookingid: number | null;
  occupieddate: string | null;
  usecustomecharge: boolean | null;
  chargeperday: number | null;
  vaccateddate: string | null;
  isvaccated: boolean | null;
  totalCharge?: number;
  daysAdmitted?: number;
}
