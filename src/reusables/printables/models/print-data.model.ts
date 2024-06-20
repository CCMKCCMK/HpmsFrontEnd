import { PrintColumn } from './print-column.model';
import { PrintDetail } from './print-detail.model';
import { PrintFooter } from './print-footer.model';
import { PrintHeader } from './print-header.model';
import { PrintRow } from './print-row.model';

export interface PrintData {
  watermark?: string;
  header: PrintHeader;
  details: PrintDetail;
  rows: PrintRow[];
  headerRows: PrintColumn[];
  footer: PrintFooter;
  detailsWidth: any[];
  removeHappyString?: boolean;
}
