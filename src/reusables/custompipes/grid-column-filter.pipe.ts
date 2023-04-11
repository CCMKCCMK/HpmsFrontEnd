import { Pipe, PipeTransform } from '@angular/core';
import { FieldHelperService } from '@shared/services/field-helper.service';

@Pipe({
  name: 'hpmsGridColumnFilter'
})
export class GridColumnFilterPipe implements PipeTransform {
  constructor(private fieldHelperService: FieldHelperService) {}
  transform(data: any, columnType: string): any {
    if (!data) return data;
    if (columnType && columnType.toLowerCase() === 'date') {
      const dateValue = new Date(data);
      return this.fieldHelperService.formatToDisplayDateValue(dateValue);
    }
    return data;
  }
}
