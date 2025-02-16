export interface DiagnosisSchedulePayments {
  id: number;
  scheduleId: number | null;
  scheduleDetailId: number | null;
  paymentDate: string | null;
  billAmount: number | null;
  paidAmount: number | null;
}
