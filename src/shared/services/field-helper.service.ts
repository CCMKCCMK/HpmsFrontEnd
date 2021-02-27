import { DateFieldConfig } from './model/date-field-config.model';
import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class FieldHelperService {
  datePipe = new DatePipe('en-Us');
  get dateControlConfig(): DateFieldConfig {
    return new DateFieldConfig();
  }
  getDateRangeValue(days: number): string {
    const dateValue = new Date();
    dateValue.setDate(dateValue.getDate() + days);
    return this.datePipe.transform(dateValue, 'yyyy-MM-dd');
  }
  displayDateFormat(dateValue: any) {
    if (!dateValue) {
      return dateValue;
    }
    return this.datePipe.transform(dateValue, 'MM-dd-yyyy');
  }
}
