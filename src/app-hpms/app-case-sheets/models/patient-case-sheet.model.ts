export interface PatientCaseSheet {
  csid: number;
  patientid?: string;
  contact?: string;
  name?: string;
  description?: string;
  patientCsUniqId?: string;
  fileDate?: Date;
  isdeleted?: boolean;
}
