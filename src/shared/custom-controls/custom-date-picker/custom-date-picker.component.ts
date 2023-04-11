import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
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
  @Input() isRequired: boolean = false;
  @Input() set selectedDate(value: any) {
    if (value) {
      this._selectedDate = value;
      this.updateSelectedIstDate();
    }
  }
  @Input() min: any;
  @Input() max: any;
  @Input() placeholder: string;
  @Input() appendTo = '';
  @Input() disableDate: boolean;
  @Input() alloWTimeStamp: boolean = true;
  @Output() dateChange = new EventEmitter();
  @ViewChild('customDatePicker') input: ElementRef<HTMLInputElement>;
  selectedIstDate: any;
  private _datePickerConfig: CustomDatePicker;
  private _selectedDate: any;

  private _maskedDateCss = 'masked-date-display';
  constructor(private appSettingsService: AppSettingsService) {
    super();
  }
  ngOnInit() {
    this.initDefaultConfig();
  }
  onModelValueChange() {
    if (!this.selectedDate) {
      return;
    }
    if (this.isIstDateFormat(this.dateFormat)) {
      this.convertSelectedDate(this.selectedDate);
    }
    const nativeDate = Extension.ToEstDate(this.selectedDate, this.dateFormat);
    this.dateChange.emit(nativeDate);
    this.updateSelectedIstDate();
  }
  get datePickerConfig(): CustomDatePicker {
    return this._datePickerConfig;
  }
  get dateFormat() {
    return this.appSettingsService?.applicationSettings?.datePcikerDateFormat;
  }
  get selectedDate() {
    return this._selectedDate || '';
  }
  get maskedDateCss() {
    return this._maskedDateCss;
  }

  changeStyle() {
    this._maskedDateCss = 'masked-date-hidden';
    setTimeout(() => {
      this.input?.nativeElement?.click();
    }, 300);
  }
  private initDefaultConfig() {
    this._maskedDateCss = 'masked-date-display';
    if (!this._datePickerConfig) {
      if (!this.appSettingsService?.applicationSettings?.datePcikerDateFormat) {
        this.appSettingsService.initApplicationSettings().subscribe(() => this.setDatePickerConfig());
        return;
      }
      this.setDatePickerConfig();
    }
  }
  private setDatePickerConfig() {
    const dateFormat = this.appSettingsService?.applicationSettings?.datePcikerDateFormat;
    this._datePickerConfig = {
      mode: 'day',
      closeOnSelect: true,
      minDate: this.min,
      maxDate: this.max,
      format: dateFormat
    };
    if (this.isIstDateFormat(dateFormat)) {
      this.convertSelectedDate(this.selectedDate);
    }
    if (this.appendTo) {
      this._datePickerConfig['appendTo'] = this.appendTo;
    }
    this._datePickerConfig['selectedDate'] = this.selectedDate;
    this._datePickerConfig['required'] = this.isRequired;
    this.updateSelectedIstDate();
  }
  convertSelectedDate(dateString) {
    //  Convert a "dd/MM/yyyy" string into a Date object
    let d = dateString.split('/');
    let dateValue = new Date(d[2] + '/' + d[1] + '/' + d[0]);
    this.selectedDate = dateValue;
  }
  isIstDateFormat(dateFormat: string) {
    if (!dateFormat) {
      return false;
    }
    const dateFormatUpper = dateFormat.toUpperCase();
    return dateFormatUpper.startsWith('DD');
  }

  private updateSelectedIstDate() {
    this._maskedDateCss = 'masked-date-display';
    if (this.selectedDate) {
      const maskedDate = `${this.selectedDate}`;
      this.selectedIstDate = Extension.ToIstDate(maskedDate, this.appSettingsService?.applicationSettings?.displayDateFormat);
      this.selectedIstDate = this.selectedIstDate === 'undefined' ? '' : this.selectedIstDate;
      setTimeout(() => {
        this.input.nativeElement.value = this.selectedIstDate || '';
      }, 200);
    }
  }
}
