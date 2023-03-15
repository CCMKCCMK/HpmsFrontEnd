import { ThermalPrintBody } from './thermal-print-body.model';
import { ThermalPrintFooter } from './thermal-print-footer.model';
import { ThermalPrintHeader } from './thermal-print-header.model';

export interface ThermalPrintData {
  header: ThermalPrintHeader;
  footer: ThermalPrintFooter;
  thermalPrintBody: ThermalPrintBody;
}
