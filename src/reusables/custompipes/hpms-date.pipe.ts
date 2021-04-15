import { Pipe, PipeTransform } from '@angular/core';
import { FieldHelperService } from '@shared/services/field-helper.service';

@Pipe({ name: 'hpmsDatePipe' })
export class HpmsDatePipe implements PipeTransform {
  constructor(private fieldHelperService: FieldHelperService) {}
  transform(date: Date | string): string {
    return this.fieldHelperService.formatDateValue(date);
  }
}
