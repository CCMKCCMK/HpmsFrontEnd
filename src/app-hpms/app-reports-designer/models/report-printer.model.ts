export interface ReportPrinting {
  label: ReportFields;
  text: ReportFields;
}
export interface ReportFields {
  value: string;
  xPosition?: string | number;
  yPosition?: string | number;
  top?: string | number;
}
