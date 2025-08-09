import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { TaxMaster } from '../model/tax-master.model';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Injectable()
export class TaxMasterService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: TaxMaster) {
    return this.baseService.post(ApiUrl.TaxMaster.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Tax', GlobalMessageConstants.message.success.saveSuccessFull);
      })
    );
  }
  getAll(): Observable<TaxMaster[]> {
    return this.baseService.get<TaxMaster[]>(ApiUrl.TaxMaster.getAll);
  }
  get(id): Observable<TaxMaster> {
    const url = ApiUrl.TaxMaster.get.replace('{id}', id);
    return this.baseService.get<TaxMaster>(url);
  }
  delete(id) {
    const url = ApiUrl.TaxMaster.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Tax', GlobalMessageConstants.message.success.deleteSuccessFull);
      })
    );
  }

  getGridSettings(): Observable<GridColumns[]> {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        const header = response[0].viewTaxMaster.columnConfig as GridColumns[];
        return header;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
