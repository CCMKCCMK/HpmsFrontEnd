import { DateFieldConfig } from './model/date-field-config.model';
import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class FieldHelperService {
  get dateControlConfig(): DateFieldConfig {
    return new DateFieldConfig();
  }
  getDateRangeValue(days: number): string {
    const dateValue = new Date();
    dateValue.setDate(dateValue.getDate() + days);
    const datePipe = new DatePipe('en-Us');
    return datePipe.transform(dateValue, 'yyyy-MM-dd');
  }
}
