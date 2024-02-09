export interface DischargeBillDetails {
  id: number;
  particulars: string;
  itemDate: string | null;
  admissionDate: string | null;
  dischargeDate: string | null;
  rate: number | null;
  quantity: number | null;
  discountPercent: number | null;
  subTotal: number | null;
  masterId: number;
}
