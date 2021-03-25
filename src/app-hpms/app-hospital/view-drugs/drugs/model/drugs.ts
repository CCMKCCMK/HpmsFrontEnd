export interface Drugs {
  isEdit?: boolean;
  drugId: number;
  drugName: string;
  orderDate?: string;
  manufactureDate: string;
  expiryDate?: string;
  isExpired?: boolean;
  buyingPrice?: number;
  sellingPrice?: number;
  baseorder?: number;
  orderCount?: number;
  rackNumber?: string | null;
  vendorid?: number;
  conversionfactor?: number;
  strength?: string | null;
  freecount?: number;
  newFreecount?: number;
  discountpercent?: number;
  discountvalue?: number;
  dosagepower?: string | null;
  batchno?: string;
  taxIds?: number[];
}
