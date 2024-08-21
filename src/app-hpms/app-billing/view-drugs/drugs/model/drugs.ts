export interface Drugs {
  drugId: number;
  drugName: string;
  orderDate?: string;
  expiryDate?: string;
  manufactureDate?: string;
  isExpired?: boolean;
  buyingPrice?: number;
  sellingPrice?: number;
  availableOrder?: any;
  newOrder?: any;
  rackNumber?: string | null;
  strength?: string | null;
  dosagepower?: string | null;
  batchno: string;
  vendorid?: number;
  vendorName?: string;
  movedMedicine?: number;
  taxIds?: number[];
  cGstPercent?: number;
  sGstPercent?: number;
}
