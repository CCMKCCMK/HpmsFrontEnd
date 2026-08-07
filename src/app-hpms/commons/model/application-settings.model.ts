import { DemoUserCredentials } from './demo-user-credentials';

export interface ApplicationSettings {
  displayDateFormat: string;
  datePcikerDateFormat: string;
  datePickerDateFormat?: string;
  moveMedicieFromPurchaseOrder: boolean;
  displayDemoUserCredentials: boolean;
  demoUserCredentials: DemoUserCredentials[];
}
