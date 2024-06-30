import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { MedicineMasterConstant } from '../constants/medicine-master.constant';
import { MedicineMaster } from '../model/medicine-master.model';

@Injectable()
export class MedicineMasterService {
  private _data: MedicineMaster;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: MedicineMaster) {
    return this.baseService.post(ApiUrl.PurchaseOrder.MedicineMaster.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Medicine', MedicineMasterConstant.message.success.save);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicineMasterConstant.message.error.saveError);
      })
    );
  }
  getAll(medicineName: string): Observable<MedicineMaster[]> {
    return this.baseService.get<MedicineMaster[]>(ApiUrl.PurchaseOrder.MedicineMaster.all + medicineName).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicineMasterConstant.message.error.allFetchError);
      })
    );
  }
  get(id): Observable<MedicineMaster> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.PurchaseOrder.MedicineMaster.get + id;
    return this.baseService.get<MedicineMaster>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicineMasterConstant.message.error.allFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PurchaseOrder.MedicineMaster.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Medicine', MedicineMasterConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicineMasterConstant.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.masterDataGridSettings).pipe(
      map((response: any) => {
        return response?.viewMedicineMaster.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
