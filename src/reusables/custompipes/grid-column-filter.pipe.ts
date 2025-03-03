import { Pipe, PipeTransform } from '@angular/core';
import { FeildHelperService } from '@shared/services/feild-helper.service';

@Pipe({
  name: 'hpmsGridColumnFilter'
})
export class GridColumnFilterPipe implements PipeTransform {
  constructor(private feildHelperService: FeildHelperService) {}
  transform(data: any, columnType: string): any {
    if (!data) return data;
    if (columnType && columnType.toLowerCase() === 'date') {
      const dateValue = new Date(data);
      return this.feildHelperService.formatToDisplayDateValue(dateValue);
    }
    return data;
  }
}
