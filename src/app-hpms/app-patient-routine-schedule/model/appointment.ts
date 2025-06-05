export interface Appointment {
  id?: string;
  date: string;
  time: string;
  recurrenceType: 'None' | 'Weekly' | 'Biweekly' | 'Monthly' | 'Custom';
  interval?: number;
  untilDate?: string;
}
