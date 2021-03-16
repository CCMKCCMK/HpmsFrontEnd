export interface InventoryManagement {
  inventoryid: number;
  itemname?: string;
  ivytypeid?: number;
  buyingprice?: string;
  manufacturigdate?: string;
  warrentyperiod?: number;
  guarretyperiod?: number;
  vendorid?: number;
  isfaulted?: boolean;
  faulteddate?: string;
  repairsolution?: string;
  description?: string;
  invoicepath?: string;
  createddate?: string;
  inventoryType?: string;
  vendorName?: string;
  capturedImages?: any[];
}
