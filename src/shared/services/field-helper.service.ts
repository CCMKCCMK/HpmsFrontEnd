import { DateFieldConfig } from './model/date-field-config.model';
import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class FieldHelperService {
  private datePipe = new DatePipe('en-Us');
  get dateControlConfig(): DateFieldConfig {
    const fieldConfig: DateFieldConfig = {
      fieldMinDate: this.formatDateValue(new Date(1950, 1, 1)),
      fieldMaxDate: this.formatDateValue(new Date(1950, 1, 1))
    };
    return fieldConfig;
  }
  getDateRangeValue(days: number): string {
    const dateValue = new Date();
    dateValue.setDate(dateValue.getDate() + days);
    return this.datePipe.transform(dateValue, 'yyyy-MM-dd');
  }
  formatDateValue(dateValue: any) {
    if (!dateValue) {
      return dateValue;
    }
    return this.datePipe.transform(dateValue, 'MM-dd-yyyy');
  }
  formatToIst(dateValue: any) {
    if (!dateValue) {
      return dateValue;
    }
    return this.datePipe.transform(dateValue, 'DD-MM-yyyy');
  }
  formatFixedPoint(num: number, places?: number): number {
    if (!num) {
      return 0.0;
    }
    if (!places) {
      places = 2;
    }
    const factor = 10 ** places;
    return Math.round(num * factor) / factor;
  }
}
