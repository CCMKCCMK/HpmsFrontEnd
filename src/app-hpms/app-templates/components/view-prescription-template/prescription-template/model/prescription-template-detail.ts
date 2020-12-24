export interface PrescriptionTemplateDetail {
  prescTempIdtId: number;
  prescTempId: number;
  drugId: number;
  drugName: string | null;
  medicineCount: number;
  frequency: string | null;
  instructions: string | null;
}
