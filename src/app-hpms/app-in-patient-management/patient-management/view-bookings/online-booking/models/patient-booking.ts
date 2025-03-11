export interface PatientBooking {
  patientName: string;
  bookingid: number;
  patientid: number | null;
  patientPhone?: string;
  consultingroom?: string;
  bookingstatus: string;
  appointmentdate: string | null;
  dischargedate?: string | null;
  diseaseid: number | null;
  diseasename: string;
  doctortoconsult?: string;
  patientToken: string;
  consultingfee: number | null;
  createddate: string | null;
  generalinstruction: string;
  height?: number;
  weight?: number;
  pr?: string;
  temprature?: string;
  bp?: string;
  spo2?: string;
  isInPatient?: boolean;
  doctorLoginEmailId?: string;
}
