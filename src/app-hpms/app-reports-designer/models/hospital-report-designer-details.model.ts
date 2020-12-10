export interface HospitalReportDesignerDetails {
  reportdetid: number;
  reportid: number | null;
  name: string;
  title: string;
  contact: string;
  email: string;
  reportContent: string;
  reportInputValue: string;
  masterReportName?: string;
}
