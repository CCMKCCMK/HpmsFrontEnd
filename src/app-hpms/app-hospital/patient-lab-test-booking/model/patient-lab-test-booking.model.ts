export interface PatientLabTestBooking {
  bookingid: number;
  patientid: number | null;
  patientName?: string;
  cubical: string;
  bookingstatus: string;
  appointmentdate: string | null;
  doctortoconsult: string;
  testfee: number | null;
  createddate: string | null;
  generalinstruction: string;
  labreportid: number | null;
}
