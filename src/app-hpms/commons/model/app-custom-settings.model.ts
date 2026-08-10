import { PieChartConfig } from '@shared/app-chart/model/pie-chart-config.model';
import { ColumnChartConfig } from '@shared/app-chart/model/column-chart-config.model';

export interface AppCustomSettings {
  medicalBillPrefix: string;
  labBillPrefix: string;
  intereimBillPrefix: string;
  patientIdPrefix: string;
  prescriptionPrefix: string;
  dischargeBillPrefix: string;
  invoiceDefaultFontSize: number;
  disableBatchNumberValidation: boolean;
  manageStockInStore: boolean;
  enableChat: boolean;
  onlyDotMatrixPrinting: boolean;
  dotMatrixPrinterName: string;
  patientCategoryChartConfig?: PieChartConfig;
  registerPatientChartConfig?: ColumnChartConfig;
}
