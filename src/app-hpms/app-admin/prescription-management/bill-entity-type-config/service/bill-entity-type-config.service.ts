import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { BillEntityType } from '../model/billEntityType';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Injectable({ providedIn: 'root' })
export class BillEntityTypeConfigService {
  private datas: BillEntityType[];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: BillEntityType) {
    return this.baseService.post(ApiUrl.HpmsMasterManagement.billEntityTypeConfig.save, data).pipe(
      map(() => {
        this.datas = undefined;
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<BillEntityType[]> {
    if (this.datas) {
      return of(this.datas);
    }
    return this.baseService.get<BillEntityType[]>(ApiUrl.HpmsMasterManagement.billEntityTypeConfig.getAll).pipe(
      tap(response => (this.datas = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<BillEntityType> {
    const url = ApiUrl.HpmsMasterManagement.billEntityTypeConfig.get.replace('{id}', id);
    return this.baseService.get<BillEntityType>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.HpmsMasterManagement.billEntityTypeConfig.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Bill Entity Type', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewBillEntityTypeConfig.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
