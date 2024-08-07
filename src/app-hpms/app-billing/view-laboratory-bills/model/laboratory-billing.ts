export interface LaboratoryBilling {
  isEdit?: boolean;
  billId: number;
  billName: string | null;
  contact: string | null;
  units: string | null;
  billAmount: number;
  billBy: string | null;
  billDate: Date;
  createdDate: Date;
  laboratoryBillingDetails: LaboratoryBillingDetails[];
  patientId?: number;
  allTests?: any[];
  discountAmount?: number;
  paidAmount?: number;
  prescribedDoctor?: string;
}

export interface LaboratoryBillingDetails {
  isEdit?: boolean;
  billDetailId: number;
  billId: number;
  testId: number;
  testName: string;
  itemCost: number;
  testResult: string | null;
  taxValue: string | '';
  discountAmount?: number;
  taxAmount?: number;
}
