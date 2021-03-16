export interface PatientCaseSheet {
  csid: number;
  patientid?: string;
  contact?: string;
  name?: string;
  description?: string;
  filestorepath?: string;
  isdeleted?: boolean;
  imageData?: string;
  imageUrl?: string;
  capturedImages?: any[];
}
