import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { BillEntityType } from '../model/billEntityType';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { DataCacheHelper } from '@shared/services/data-cache-helper';

@Injectable({ providedIn: 'root' })
export class BillEntityTypeConfigService extends DataCacheHelper {
  private _itemList: BillEntityType[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {
    super();
  }
  save(data: BillEntityType) {
    return this.baseService.post(ApiUrl.HpmsMasterManagement.billEntityTypeConfig.save, data).pipe(
      tap(etid => {
        this.updateBillEntityToCache(data, etid);
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<BillEntityType[]> {
    return this.baseService.get<BillEntityType[]>(ApiUrl.HpmsMasterManagement.billEntityTypeConfig.getAll);
  }
  get(id): Observable<BillEntityType> {
    const url = ApiUrl.HpmsMasterManagement.billEntityTypeConfig.get.replace('{id}', id);
    return this.baseService.get<BillEntityType>(url);
  }
  delete(id) {
    const url = ApiUrl.HpmsMasterManagement.billEntityTypeConfig.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(response => {
        this._itemList = this.removeItemFromCache({
          itemList: this._itemList,
          filtetColumn: 'etid',
          filterValue: id
        });
        this.snackBarService.successNotification('Bill Particulars Type', GlobalMessageConstants.message.success.deleteSuccessFull);
        return response;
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

  private updateBillEntityToCache(data: BillEntityType, id: any) {
    this._itemList = this.updateItemToCache({
      itemList: this._itemList,
      item: data,
      filtetColumn: 'etid',
      filterValue: id
    });
  }
}
