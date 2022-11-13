export interface PatientRegistration {
  patientid: number;
  patientname: string;
  dob: string | null;
  age: number | null;
  patientaddress: string;
  contact: string;
  patientemailid: string;
  patienttype: string;
  createddate: string | null;
  gender: string;
  qrCodeContent: string;
  qrCodeBase64: string;
  customid: string;
  patientPassword:string;
}
