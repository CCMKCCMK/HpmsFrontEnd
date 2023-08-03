export interface InPatientLaboratoryMap {
  iprid: number;
  patientid: number | null;
  bookingid: number | null;
  testname: string;
  findings: string;
  reportdate: string | null;
  isavailable: boolean | null;
}
