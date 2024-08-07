export interface MedicalBilling {
  isEdit?: boolean;
  billId: number;
  billName: string | null;
  contact: string | null;
  drugId: number;
  billAmount: number;
  billBy: string | null;
  billDate: Date;
  createdDate: Date;
  medicalBillingDetails: MedicalBillingDetails[];
  patientId?: number;
  allDrugs?: any[];
  discountAmount?: number;
  paidAmount?: number;
  prescribedDoctor?: string;
}
export interface MedicalBillingDetails {
  isEdit?: boolean;
  billDetailId: number;
  billId: number;
  drugId: number;
  drugName: string;
  batchNo?: string;
  quantity: number;
  itemCost: number;
  taxValue: string | '';
  discountAmount?: number;
  taxAmount?: number;
  totalAmount?: number;
}
export interface ReturnMedicalBillModel {
  drugId: number;
  itemName: string;
  expiryDate: string;
  quantity: number;
  billName: string;
  contact: string;
  billDetailId: number;
  billDate: string;
  price: number;
  tax: number;
  batchNo: string;
}
