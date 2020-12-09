import { DateFieldConfig } from './model/date-field-config.model';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FieldHelperService {
  get dateControlConfig(): DateFieldConfig {
    return new DateFieldConfig();
  }
  getDateRangeValue(days: number): Date {
    const dateValue = new Date();
    dateValue.setDate(dateValue.getDate() + days);
    return dateValue;
  }
}
