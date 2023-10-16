export interface RichTextReport {
  rtid: number;
  reportname: string;
  contact: string;
  htmlstring: string;
  patientSignature?: string;
  doctorSignature?: string;
}
