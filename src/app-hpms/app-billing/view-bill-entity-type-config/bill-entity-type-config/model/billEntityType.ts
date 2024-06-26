export interface BillEntityType {
  etid: number;
  entitytype: string;
  charge: number;
  cGstPercent?: number;
  sGstPercent?: number;
  isdeleted: boolean;
}
