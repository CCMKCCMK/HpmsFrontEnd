export interface PatientCaseSheet {
  csid: number;
  patientid?: string;
  contact?: string;
  name?: string;
  description?: string;
  filestorepath?: string;
  isdeleted?: boolean;
  fileData?: any;
  urlData?: string;
  capturedImages?: any[];
  fileName: string;
}
