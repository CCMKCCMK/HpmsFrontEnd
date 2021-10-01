import { ControlValueAccessor } from '@angular/forms';
import { Input, Directive } from '@angular/core';

@Directive()
export class CustomControlValueAccessor implements ControlValueAccessor {
  @Input('value') public val: any;
  onChange: any = () => {};
  onTouched: any = () => {};

  get value() {
    return this.val;
  }

  set value(val) {
    this.val = val;
    this.onChange(val);
  }

  writeValue(obj: any): void {
    this.value = obj;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {}
}
