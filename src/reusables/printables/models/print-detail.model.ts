import { PrintDetailAdditionalRows } from './print-detail-additional-rows.model';

export interface PrintDetail {
  name: string;
  contact: string;
  invoiceSectionHeader?: string;
  invoiceLabel?: string;
  invoiceNo?: string;
  date?: string;
  invoiceTotal?: number;
  addTotalRow?: boolean;
  printDetailAdditionalRows?: PrintDetailAdditionalRows[];
}
