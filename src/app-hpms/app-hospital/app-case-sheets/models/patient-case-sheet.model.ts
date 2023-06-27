export interface PatientCaseSheet {
  csid: number;
  patientid: string;
  contact: string;
  name: string;
  description: string;
  fileDate: string | null;
  patientCsUniqId: string;
  isdeleted: boolean | null;
  dob: string | null;
  age: number | null;
  sex: string;
  address: string;
  district: string;
  state: string;
  height: number | null;
  weight: number | null;
  patientAddictedTo: string;
  service: string;
  allergicTo: string;
}
