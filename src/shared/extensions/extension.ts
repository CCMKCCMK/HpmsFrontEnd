import { DatePipe } from '@angular/common';
import { AppDateFormatt } from 'app-hpms/constants/App.Enums';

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
  public static ToEstDate(data: any): any {
    let dateValue = new Date();
    if (data) {
      const dateNumber = Date.parse(data);
      if (!isNaN(dateNumber)) {
        dateValue = new Date(dateNumber);
      }
    }
    let dd = dateValue.getDate();
    let mm = dateValue.getMonth() + 1;
    const yyyy = dateValue.getFullYear();
    let dayValue = dd.toString();
    if (dd < 10) {
      dayValue = '0' + dd.toString();
    }
    let monthValue = mm.toString();
    if (mm < 10) {
      monthValue = '0' + mm.toString();
    }
    let hour = ('0' + dateValue.getHours()).slice(-2);
    let minute = ('0' + dateValue.getMinutes()).slice(-2);
    let seconds = ('0' + dateValue.getSeconds()).slice(-2);
    //MM/dd/yyyy HH:mm:ss
    const formattedDate = monthValue + '/' + dayValue + '/' + yyyy; //+ ' ' + hour + ':' + minute + ':' + seconds;
    return formattedDate;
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
