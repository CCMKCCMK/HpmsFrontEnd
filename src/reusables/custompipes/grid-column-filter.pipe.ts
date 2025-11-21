import { Pipe, PipeTransform } from '@angular/core';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Pipe({
  name: 'hpmsGridColumnFilter'
})
export class GridColumnFilterPipe implements PipeTransform {
  constructor(private dateFieldHelperService: DateFieldHelperService) {}
  transform(data: any, columnType: string): any {
    if (!data) return data;
    if (columnType && columnType.toLowerCase() === 'date') {
      const dateValue = new Date(data);
      return this.dateFieldHelperService.formatToDisplayDateValue(dateValue);
    }
    return data;
  }
}
