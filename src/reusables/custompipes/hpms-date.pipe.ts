import { Pipe, PipeTransform } from '@angular/core';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Pipe({ name: 'hpmsDatePipe' })
export class HpmsDatePipe implements PipeTransform {
  constructor(private dateFieldHelperService: DateFieldHelperService) {}
  transform(date: Date | string): string {
    return this.dateFieldHelperService.formatDateValue(date);
  }
}
