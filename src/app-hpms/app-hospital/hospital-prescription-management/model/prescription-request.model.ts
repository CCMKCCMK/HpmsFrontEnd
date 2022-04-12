export interface PrescriptionChangeReqest {
  crid: number;
  prescriptionid: number | null;
  reqtdoctorid: number | null;
  requestdate: string | null;
  reqstatus: number | null;
  responsedate: string | null;
}
