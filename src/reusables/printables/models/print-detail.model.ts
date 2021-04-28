import { PrintDetailAdditionalRows } from './print-detail-additional-rows.model';

export interface PrintDetail {
  qrContent: string;
  invoiceSectionHeader?: string;
  invoiceTotal?: number;
  addTotalRow?: boolean;
  printDetailAdditionalRows?: PrintDetailAdditionalRows[];
}
