import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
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
  @Input() selectedDate: any;
  @Input() min: any;
  @Input() max: any;
  @Input() placeholder: string;
  @Output() dateChange = new EventEmitter();
  private _datePickerConfig: CustomDatePicker;
  ngOnInit() {
    this.initDefaultConfig();
  }
  onSelect($event) {
    this.dateChange.emit(this.selectedDate);
  }
  get datePickerConfig(): CustomDatePicker {
    return this._datePickerConfig;
  }
  private initDefaultConfig() {
    if (!this._datePickerConfig) {
      this._datePickerConfig = {
        mode: 'day',
        closeOnSelect: true,
        minDate: this.min,
        maxDate: this.max
      };
      this._datePickerConfig['selectedDate'] = this.selectedDate;
      this._datePickerConfig['required'] = this.isRequired;
    }
  }
}
