export interface TaxMaster {
  taxId: number;
  taxName: string;
  taxDescription: string;
  percentage: number | null;
  isActive: boolean | null;
}
