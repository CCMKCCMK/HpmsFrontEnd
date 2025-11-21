import { DateFieldConfig } from './model/date-field-config.model';
import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AppDateFormatt } from 'app-hpms/constants/App.Enums';
import { CompareBy } from '@shared/constants/compare-by.enum';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
import * as moment from 'moment';
import { Extension } from '@shared/extensions/extension';

@Injectable({ providedIn: 'root' })
export class DateFieldHelperService {
  private datePipe = new DatePipe('en-Us');
  constructor(private appSettingsService: AppSettingsService) {}
  get dateControlConfig(): DateFieldConfig {
    const fieldConfig: DateFieldConfig = {
      fieldMinDate: this.formatDateValue(new Date(1950, 1, 1)),
      fieldMaxDate: this.formatDateValue(new Date(1950, 1, 1))
    };
    return fieldConfig;
  }
  getDateRangeValue(days?: number): string {
    const dateValue = new Date();
    if (days) {
      dateValue.setDate(dateValue.getDate() + days);
    } else {
      dateValue.setDate(dateValue.getDate());
    }
    const convertedDate = moment(dateValue);
    return convertedDate.format(AppDateFormatt.EstSlashSeperated);
  }

  formatDateValueToEst(dateValue: any, format: string = 'MM/DD/yyyy') {
    return Extension.ToEstDate(dateValue, format);
  }
  formatToDisplayDateValue(dateValue: any) {
    return Extension.ToFormattedDate(dateValue, this.appSettingsService?.applicationSettings?.displayDateFormat);
  }
  formatDateValue(dateValue: any) {
    return Extension.ToFormattedDate(dateValue, this.appSettingsService?.applicationSettings?.datePcikerDateFormat);
  }
  formatFixedPoint(num: number, places?: number): number {
    if (!num) {
      return 0.0;
    }
    if (!places) {
      places = 1;
    }
    const factor = 10 ** places;
    return Math.round(num * factor) / factor;
  }
  compareDate(startDate: any, endDate: any, compareBy: CompareBy): any {
    startDate = Date.parse(this.formatDateValueToEst(startDate));
    endDate = Date.parse(this.formatDateValueToEst(endDate));
    switch (compareBy) {
      case CompareBy.GreaterThan:
        return endDate > startDate;
    }
    return null;
  }
  getDateByDaysNumber(daysValue: number) {
    let dateByDayValue = new Date();
    if (daysValue && !isNaN(daysValue)) {
      const dateNumber = daysValue > 0 ? -daysValue : daysValue;
      const yearInDays = dateNumber * 365;
      dateByDayValue.setDate(yearInDays);
    }
    return dateByDayValue;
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
