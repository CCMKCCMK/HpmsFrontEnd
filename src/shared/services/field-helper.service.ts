import { DateFieldConfig } from './model/date-field-config.model';
import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AppDateFormatt } from 'app-hpms/constants/App.Enums';
import { CompareBy } from '@shared/constants/compare-by.enum';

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
    return this.datePipe.transform(dateValue, AppDateFormatt.ESTYYY);
  }
  formatDateValue(dateValue: any) {
    if (!dateValue) {
      return dateValue;
    }
    return this.datePipe.transform(dateValue, AppDateFormatt.EST);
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
  compareDate(startDate: any, endDate: any, compareBy: CompareBy): any {
    startDate = Date.parse(this.formatDateValue(startDate));
    endDate = Date.parse(this.formatDateValue(endDate));
    switch (compareBy) {
      case CompareBy.GreaterThan:
        return endDate > startDate;
    }
    return null;
  }

  calculateAge(dateValue) {
    if (dateValue) {
      var today = new Date();
      var birthDate = new Date(dateValue);
      var age = today.getFullYear() - birthDate.getFullYear();
      var m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age -= 1;
      }
      return age;
    }
  }
}
