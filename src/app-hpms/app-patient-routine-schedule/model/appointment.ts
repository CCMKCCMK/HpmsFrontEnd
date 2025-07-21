import { AppointmentType } from './appointment-type';
import { RecurrenceType } from './recurrence-type';

export interface Appointment {
  id: number;
  date: string;
  time: string;
  name?: string;
  patientName?: string;
  doctorName?: string;
  recurrenceType: RecurrenceType;
  interval?: number;
  untilDate?: string;
  appointmentStatus?: string;
  appointmentType: AppointmentType;
  patientId?: number;
  doctorId?: number;
  description?: string;
}
