import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { NotificationConfigConstant } from '../constants/notification-config.constant';
import { NotificationConfig } from '../model/notification-config.model';

@Injectable()
export class NotificationConfigService {
  private _data: NotificationConfig;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: NotificationConfig) {
    return this.baseService.post(ApiUrl.Admin.NotificationConfig.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Notification', NotificationConfigConstant.message.success.save);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, NotificationConfigConstant.message.error.saveError);
      })
    );
  }
  getAll(): Observable<NotificationConfig[]> {
    return this.baseService.get<NotificationConfig[]>(ApiUrl.Admin.NotificationConfig.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, NotificationConfigConstant.message.error.allFetchError);
      })
    );
  }
  get(id): Observable<NotificationConfig> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Admin.NotificationConfig.get + id;
    return this.baseService.get<NotificationConfig>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, NotificationConfigConstant.message.error.allFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Admin.NotificationConfig.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Notification', NotificationConfigConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, NotificationConfigConstant.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.adminGridSettings).pipe(
      map((response: any) => {
        return response?.viewNotificationConfig.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
