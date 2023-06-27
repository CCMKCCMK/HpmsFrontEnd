export interface PatientCaseSheetDetails {
  csdid: number;
  csid: number;
  fileStorePath?: string;
  name: string;
  notes?: string;
  leafDate: string | null;
  uploadDate?: string | null;
  fileData?: any;
  urlData?: string;
  capturedImages?: any[];
  fileName: string;
}
