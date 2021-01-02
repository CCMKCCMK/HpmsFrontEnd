import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hpmsGridColumnFilter'
})
export class GridColumnFilterPipe implements PipeTransform {
  transform(data: any, columnType: string): any {
    if (!data) return data;
    if (columnType && columnType.toLowerCase() === 'date') {
      const dateValue = new Date(data);
      const datePipe = new DatePipe('en-Us');
      return datePipe.transform(dateValue, 'MM-dd-yyyy');
    }
    return data;
  }
}
