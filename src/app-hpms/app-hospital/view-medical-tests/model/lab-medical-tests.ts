export interface LabMedicalTests {
  isEdit?: boolean;
  testId: number;
  testName: string | null;
  displayName: string | null;
  sellingPrice: number;
  normalValue: string;
  taxIds?: number[];
}
