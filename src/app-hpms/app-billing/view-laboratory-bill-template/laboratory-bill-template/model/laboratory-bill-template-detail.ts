export interface LaboratoryBillTemplateDetail {
  templateDetailId: number;
  templateId: number;
  testId: number;
  testName: string | null;
  itemCost: number;
  testResult: string | null;
  taxValue?: string | null;
}
