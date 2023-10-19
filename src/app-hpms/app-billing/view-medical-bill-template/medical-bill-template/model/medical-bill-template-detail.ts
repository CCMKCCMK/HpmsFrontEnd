export interface MedicalBillTemplateDetail {
  tempplateId: number;
  templateDetailId: number;
  drugId: number;
  drugName: string | null;
  quantity: number;
  itemCost: number | null;
  taxValue?: string;
}
