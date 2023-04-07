import { DatePipe } from '@angular/common';
import { AppDateFormatt } from 'app-hpms/constants/App.Enums';
import * as moment from 'moment';

export abstract class Extension {
  private static datePipe = new DatePipe('en-Us');
  public static isValidObject(data: any): boolean {
    if (data === undefined || !Boolean(data)) {
      return false;
    }
    if (Object.keys(data).length === 0) {
      return false;
    }
    return true;
  }
  public static ToFormattedDate(dateValue: string, format: string = 'MM/DD/yyyy'): any {
    if (!dateValue) {
      return dateValue;
    }
    const convertedDate = moment(dateValue);
    return convertedDate.isValid() ? convertedDate.format(format) : dateValue;
  }
  public static ToIstDate(dateValue: string): any {
    if (!dateValue) {
      return dateValue;
    }
    const format: string = 'DD/MM/YYYY';
    const convertedDate = moment(dateValue);
    var fomattedDate = convertedDate.isValid() ? convertedDate.format(format) : dateValue;
    return fomattedDate;
  }
  public static ToEstDate(dateValue: string, format: string = 'MM/DD/yyyy'): any {
    if (!dateValue) {
      return dateValue;
    }
    const convertedDate = moment(dateValue);
    return convertedDate.isValid() ? convertedDate.format(format) : dateValue;
  }
  public static ToEstDateWithTime(data: any): any {
    let dateValue = new Date();
    if (data) {
      const dateNumber = Date.parse(data);
      if (!isNaN(dateNumber)) {
        dateValue = new Date(dateNumber);
      }
    }
    const formattedDate = this.datePipe.transform(dateValue, AppDateFormatt.ESTWithTime);
    return formattedDate;
  }
  public static ToNativeDate(data: any): Date {
    if (data) {
      const dateNumber = Date.parse(data);
      if (!isNaN(dateNumber)) {
        return new Date(dateNumber);
      }
    }
    return new Date();
  }
}
