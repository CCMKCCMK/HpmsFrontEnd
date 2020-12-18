import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

export interface ReportRequest {
  queryFilterAttribute1?: QueryFilterAttribute;
  value1?: any;
  queryFilterAttribute2?: QueryFilterAttribute;
  value2?: any;
  hasTwoFilters?: boolean;
}
