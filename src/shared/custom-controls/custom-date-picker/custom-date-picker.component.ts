import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
import { CustomControlValueAccessor } from '../custom-control-value-accessor';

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
  @Input() rowIndex: number;
  @Input() set selectedDate(value: any) {
    if (value && value !== this.tempSelected) {
      this._selectedDate = Extension.ToNativeDate(value);
    }
  }
  @Input() min: any;
  @Input() max: any;
  @Input() placeholder: string;
  @Input() appendTo = '';
  @Input() disableDate: boolean;
  @Input() alloWTimeStamp: boolean = true;
  @Output() dateChange = new EventEmitter();
  @Output() rowIndexDateChange = new EventEmitter();
  selectedIstDate: any;
  private _selectedDate: any;
  private tempSelected: any;
  constructor(private appSettingsService: AppSettingsService) {
    super();
  }
  ngOnInit() {
    this.initDefaultConfig();
  }
  inputChange() {
    this.emitDateValue(this.selectedDate);
  }
  emitDateValue($event) {
    if (!$event) {
      return;
    }
    let convertedDate = Extension.ToEstDate($event, this.dateFormat);
    if (this.isIstDateFormat(this.dateFormat)) {
      convertedDate = this.convertSelectedDate(convertedDate);
    }
    this.tempSelected = `${convertedDate}`;
    this.dateChange.emit(convertedDate);
    this.rowIndexDateChange.emit({ rowIndex: this.rowIndex, value: convertedDate });
    this.updateSelectedIstDate(convertedDate);
  }
  get dateFormat() {
    return this.appSettingsService?.applicationSettings?.datePcikerDateFormat;
  }
  get selectedDate() {
    return this._selectedDate || '';
  }
  private initDefaultConfig() {
    if (!this.appSettingsService?.applicationSettings?.datePcikerDateFormat) {
      this.appSettingsService.initApplicationSettings().subscribe(() => this.setDatePickerConfig());
      return;
    }
    this.setDatePickerConfig();
  }
  private setDatePickerConfig() {
    const dateFormat = this.appSettingsService?.applicationSettings?.datePcikerDateFormat;
    if (this.isIstDateFormat(dateFormat)) {
      this.selectedDate = this.convertSelectedDate(this.selectedDate);
      this.updateSelectedIstDate(this.selectedDate);
    }
  }
  convertSelectedDate(dateString) {
    //  Convert a "dd/MM/yyyy" string into a Date object
    let d = dateString.split('/');
    let dateValue = new Date(d[2] + '/' + d[1] + '/' + d[0]);
    return dateValue;
  }
  isIstDateFormat(dateFormat: string) {
    if (!dateFormat) {
      return false;
    }
    const dateFormatUpper = dateFormat.toUpperCase();
    return dateFormatUpper.startsWith('DD');
  }

  private updateSelectedIstDate(nativeDate) {
    if (nativeDate) {
      const maskedDate = `${nativeDate}`;
      this.selectedIstDate = Extension.ToIstDate(maskedDate, this.appSettingsService?.applicationSettings?.displayDateFormat);
      this.selectedIstDate = this.selectedIstDate === 'undefined' ? '' : this.selectedIstDate;
    }
  }
}
