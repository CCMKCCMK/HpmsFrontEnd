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
  orderCount?: number;
  availableOrder?: number;
  rackNumber?: string | null;
  vendorName?: string | null;
  vendorAddress?: string | null;
  vendorPhone?: string | null;
  vendorNotes?: string | null;
  soldorders?: number;
  neworders?: number;
  strength?: string | null;
  dosagepower?: string | null;
}
