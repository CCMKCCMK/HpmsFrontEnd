export interface Drugs {
  drugId: number;
  drugName: string;
  expiryDate?: string;
  isExpired?: boolean;
  sellingPrice?: number;
  availableOrder?: number;
  rackNumber?: string | null;
  strength?: string | null;
  dosagepower?: string | null;
  batchno: string;
  movedMedicine?: number;
  taxIds?: number[];
}
