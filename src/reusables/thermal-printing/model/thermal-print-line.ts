export interface ThermalPrintLine {
  data: any;
  bold: boolean;
  alignment?: string;
  fontSize?: number;
  isBarCodeText?: boolean;
  isUnderLine?: boolean;
  fontStyle?: string;
}
export interface ThermalPrintBillDetails {
  name?: string;
  contact?: string;
  billDate?: string;
  billId?: string;
  billAmount?: number;
}
