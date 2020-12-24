import { PrescriptionTemplateDetail } from './prescription-template-detail';

export interface PrescriptionTemplate {
  prescTempId: number;
  templateName: string;
  isActive: boolean;
  prescriptionTemplateDetails: PrescriptionTemplateDetail[];
  allDrugs?: any[];
  allFrequency?: any[];
}
