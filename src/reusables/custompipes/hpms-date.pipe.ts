import { Pipe, PipeTransform } from '@angular/core';
import { FeildHelperService } from '@shared/services/feild-helper.service';

@Pipe({ name: 'hpmsDatePipe' })
export class HpmsDatePipe implements PipeTransform {
  constructor(private feildHelperService: FeildHelperService) {}
  transform(date: Date | string): string {
    return this.feildHelperService.formatDateValue(date);
  }
}
