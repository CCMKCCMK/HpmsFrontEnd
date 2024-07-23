import { ThermalPrintBody } from './thermal-print-body.model';
import { ThermalPrintFooter } from './thermal-print-footer.model';
import { ThermalPrintHeader } from './thermal-print-header.model';
import { ThermalPrintBillDetails } from './thermal-print-line';

export interface ThermalPrintData {
  header: ThermalPrintHeader;
  thermalPrintBillDetails: ThermalPrintBillDetails;
  footer: ThermalPrintFooter;
  thermalPrintBody: ThermalPrintBody;
}
