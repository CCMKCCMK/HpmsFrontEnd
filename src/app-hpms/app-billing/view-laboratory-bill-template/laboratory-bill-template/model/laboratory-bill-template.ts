import { LaboratoryBillTemplateDetail } from './laboratory-bill-template-detail';

export interface LaboratoryBillTemplate {
  templateId: number;
  templateName: string;
  laboratoryBillDetailTemplates: LaboratoryBillTemplateDetail[];
  allTests?: any[];
}
