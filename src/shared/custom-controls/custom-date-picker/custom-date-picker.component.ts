import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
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
  constructor(private appSettingsService: AppSettingsService) {
    super();
  }
  ngOnInit() {
    this.initDefaultConfig();
  }
  onModelValueChange() {
    const cloneDate = JSON.stringify(this.selectedDate);
    debugger;
    const nativeDate = Extension.ToEstDate(cloneDate);

    this.dateChange.emit(nativeDate);
  }
  get datePickerConfig(): CustomDatePicker {
    return this._datePickerConfig;
  }
  get dateFormat() {
    return this.appSettingsService?.applicationSettings?.datePcikerDateFormat;
  }
  get selectedDate() {
    return this._selectedDate;
  }
  private initDefaultConfig() {
    if (!this._datePickerConfig) {
      this._datePickerConfig = {
        mode: 'day',
        closeOnSelect: true,
        minDate: this.min,
        maxDate: this.max,
        format: this.appSettingsService?.applicationSettings?.datePcikerDateFormat
      };
      if (this.appendTo) {
        this._datePickerConfig['appendTo'] = this.appendTo;
      }
      this._datePickerConfig['selectedDate'] = this.selectedDate;
      this._datePickerConfig['required'] = this.isRequired;
    }
  }
}
