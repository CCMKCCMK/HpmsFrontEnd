export interface PatientBooking {
  patientName: string;
  bookingid: number;
  patientid: number | null;
  bookingstatus: string;
  appointmentdate: string | null;
  diseaseid: number | null;
  diseasename: string;
  doctortoconsult: string;
  consultingfee: number | null;
  dischargedate: string | null;
  createddate: string | null;
  generalinstruction: string;
}
