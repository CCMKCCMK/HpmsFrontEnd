export interface DischargeBillDetails {
  id: number;
  particulars: string;
  rate: number | null;
  itemDate?: Date;
  quantity: number | null;
  discountPercent: number | null;
  subTotal: number | null;
  masterId: number;
}
