export interface InPatientDoctorsMap {
  ipdid: number;
  patientid: number | null;
  bookingid: number | null;
  dsrid: number | null;
  doctorName: string | null;
  scheduletime: string | null;
  notes: string;
}
