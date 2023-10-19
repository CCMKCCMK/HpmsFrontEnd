export interface DoctorsPrescriptionDetail {
  isEdit?: boolean;
  prescdtId: number;
  prescId: number;
  drugId: number;
  drugName: string | null;
  medicineCount: number;
  frequency: string | null;
  instructions: string | null;
}
