import { PatientIdTypes } from 'app-hpms/constants/App.Enums';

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
  patientPassword: string;
  idProof?: string;
  idProofData?: any;
  imageUrl?: string;
  idType?: any;
  allergicNotes?: string;
  profession?: string;
  referedBy?: string;
  pregnant?: boolean;
  nursingChild?: boolean;
  familyPhysician?: string;
  familyPhysicianPhone?: string;
  allergicMedicines?: string;
  mainComplaints?: string;
}
