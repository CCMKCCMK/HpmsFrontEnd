import { DatePipe } from '@angular/common';

export class DateFieldConfig {
  dateValue: Date;
  fieldMinDate: string;
  fieldMaxDate: string;
  constructor() {
    this.dateValue = new Date();
    const datePipe = new DatePipe('en-Us');
    this.fieldMinDate = datePipe.transform(new Date(1950, 1, 1), 'MM-dd-yyyy');
    this.fieldMaxDate = datePipe.transform(new Date(this.dateValue.getFullYear() - 3, 1, 1), 'MM-dd-yyyy');
  }
}
