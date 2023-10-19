import { MedicalBillTemplateDetail } from './medical-bill-template-detail';

export interface MedicalBillTemplate {
  templateId: number;
  templateName: string;
  medicallBillDetailTemplates: MedicalBillTemplateDetail[];
  allDrugs?: any[];
}
