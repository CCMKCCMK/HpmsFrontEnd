export class DateFieldConfig {
  dateValue: Date;
  fieldMinDate: Date;
  fieldMaxDate: Date;
  constructor() {
    this.dateValue = new Date();
    this.fieldMinDate = new Date(1950, 1, 1);
    this.fieldMaxDate = new Date(this.dateValue.getFullYear() - 3, 1, 1);
  }
}
