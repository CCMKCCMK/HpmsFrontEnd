import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { SchedulerConfigConstant } from '../constants/scheduler-config-constants';
import { SchedulerConfig } from '../model/scheduler-config.model';

@Injectable()
export class SchedulerConfigService {
  private _data: SchedulerConfig;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: SchedulerConfig) {
    return this.baseService.post(ApiUrl.Admin.SchedulerConfig.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Scheduler', SchedulerConfigConstant.message.success.save);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, SchedulerConfigConstant.message.error.saveError);
      })
    );
  }
  getAll(): Observable<SchedulerConfig[]> {
    return this.baseService.get<SchedulerConfig[]>(ApiUrl.Admin.SchedulerConfig.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, SchedulerConfigConstant.message.error.allFetchError);
      })
    );
  }
  get(id): Observable<SchedulerConfig> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Admin.SchedulerConfig.get + id;
    return this.baseService.get<SchedulerConfig>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, SchedulerConfigConstant.message.error.allFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Admin.SchedulerConfig.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Scheduler', SchedulerConfigConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, SchedulerConfigConstant.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.adminGridSettings).pipe(
      map((resposne: any) => {
        return resposne?.viewSchedulerConfig.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
