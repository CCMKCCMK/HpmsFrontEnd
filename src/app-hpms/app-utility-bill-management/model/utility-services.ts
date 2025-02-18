export interface UtilityServices {
  id: number;
  masterId: number | null;
  name: string;
  billDate: string;
  isPaid: boolean;
  serviceNumber: string;
  mobileNumber: string;
  serviceRegisteredName: string;
  remainderInDays: number | null;
}
