export interface Bed {
  bedid: number;
  bedno: string;
  wardid: number | null;
  bedtype: number | null;
  inheritwardcharge: boolean | null;
  chargeperday: number | null;
  isoccupied: boolean | null;
  wardName?: string;
  bedIndex?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  bedCss?: string;
}
