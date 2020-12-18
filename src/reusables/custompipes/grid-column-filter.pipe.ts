import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hpmsGridColumnFilter'
})
export class GridColumnFilterPipe implements PipeTransform {
  transform(data: any): any {
    if (!data) return data;
    const timestamp = Date.parse(data);

    if (!isNaN(timestamp) && timestamp > 0) {
      const dateValue = new Date(timestamp);
      const datePipe = new DatePipe('en-Us');
      return datePipe.transform(dateValue, 'MM-dd-yyyy');
    }
    return data;
  }
}
