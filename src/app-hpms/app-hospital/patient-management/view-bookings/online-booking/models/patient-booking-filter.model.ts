import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

export interface PatientBookingFilter {
  queryFilterAttribute: QueryFilterAttribute;
  value: string;
  filterByDoctor: boolean;
  isInpatient: boolean;
}
