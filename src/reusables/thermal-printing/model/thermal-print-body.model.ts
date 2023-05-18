import { ThermalPrintColumnHeader } from './thermal-print-column-header';
import { ThermalPrintLine } from './thermal-print-line';

export interface ThermalPrintBody {
  isTable: boolean;
  printData?: ThermalPrintLine[];
  columnHeaders: ThermalPrintColumnHeader[];
  rows: any[][];
}
