import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, ViewChildren } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ClrDateInput } from '@clr/angular';
import { AppDateFormatt } from 'app-hpms/constants/App.Enums';
import { CustomControlValueAccessor } from '../custom-control-value-accessor';
import { CustomDatePicker } from './model/custom-date-picker.model';

@Component({
  selector: 'hpms-custom-date-picker',
  templateUrl: './custom-date-picker.component.html',
  styleUrls: ['./custom-date-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: CustomDatePickerComponent,
      multi: true
    }
  ]
})
export class CustomDatePickerComponent extends CustomControlValueAccessor implements OnInit {
  @ViewChildren(ClrDateInput) dateBox: ClrDateInput;

  @Input() isRequired: boolean = false;
  @Input() set selectedDate(value: any) {
    this._selectedDate = value;
  }
  @Input() min: any;
  @Input() max: any;
  @Input() placeholder: string;
  @Input() appendTo = '';
  @Input() disableDate: boolean;
  @Input() alloWTimeStamp: boolean = true;
  @Output() dateChange = new EventEmitter();

  private _datePickerConfig: CustomDatePicker;
  private _selectedDate: any;
  private displayedDateFieldValue = '';
  private dateValueMinLength = 5; // date/month/year
  private datePipe = new DatePipe('en-Us');
  /**
   *
   */
  constructor() {
    super();
  }
  ngOnInit() {
    this.displayedDateFieldValue = this.datePipe.transform(this._selectedDate, this.dateFormat) || '';
    setTimeout(() => this.setTextBoxControlValue(), 50);
  }
  get selectedDate() {
    return this._selectedDate;
  }
  get datePickerConfig(): CustomDatePicker {
    return this._datePickerConfig;
  }

  onInputChange($event) {
    const newValue: string = $event?.target?.value?.trim();
    const isNewValueEmpty = newValue === '';
    const isNewValueNotANumber = isNaN(+newValue);
    const isNewValueHasMinLength = newValue?.length >= this.dateValueMinLength;

    if (isNewValueEmpty) {
      this.dateChange.emit({ formattedValue: newValue, isValid: true });
      return;
    } else if (isNewValueNotANumber && isNewValueHasMinLength) {
      this.dateChange.emit({ formattedValue: this.displayedDateFieldValue, isValid: true });
    } else {
      this.onValueChange(null);
    }
  }

  onValueChange($event) {
    if ($event) {
      try {
        this.parseDateValue($event);
        setTimeout(() => this.setTextBoxControlValue(), 50);
      } catch {}
    }
    this.dateChange.emit(this.displayedDateFieldValue);
  }
  private parseDateValue($event) {
    const todayDate = new Date($event);
    const toGetTime = new Date();
    todayDate.setHours(toGetTime.getHours(), toGetTime.getMinutes(), toGetTime.getSeconds(), toGetTime.getMilliseconds());

    const formateValue = this.datePipe.transform(todayDate, this.dateFormat) || '';
    this.selectedDate = formateValue;
    this.displayedDateFieldValue = formateValue;
  }

  private setTextBoxControlValue() {
    if (this.dateBox && this.dateBox['first']?.el?.nativeElement) {
      this.dateBox['first'].el.nativeElement.value = this.displayedDateFieldValue;
      this.dateBox['first'].el.nativeElement.title = this.displayedDateFieldValue;
    }
  }
  private get dateFormat(): string {
    return this.alloWTimeStamp ? AppDateFormatt.ESTWithTime : AppDateFormatt.EST;
  }
}
