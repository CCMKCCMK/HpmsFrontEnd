import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { UserNotificationMapConstant } from '../constants/user-notification-map.constant';
import { UserNotificationMap } from '../model/user-notification-map.model';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { NotificationConfigService } from '../../notification-config/services/notification-config.service';

@Injectable()
export class UserNotificationMapService {
  private _data: UserNotificationMap;
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private adminDashboardService: AdminDashboardService,
    private notificationConfigService: NotificationConfigService
  ) {}
  save(data: UserNotificationMap) {
    return this.baseService.post(ApiUrl.Admin.NotificationMapConfig.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Notification Map', UserNotificationMapConstant.message.success.save);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserNotificationMapConstant.message.error.saveError);
      })
    );
  }
  getAll(): Observable<UserNotificationMap[]> {
    return this.baseService.get<UserNotificationMap[]>(ApiUrl.Admin.NotificationMapConfig.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, UserNotificationMapConstant.message.error.allFetchError);
      })
    );
  }
  get(id): Observable<UserNotificationMap> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Admin.NotificationMapConfig.get + id;
    return this.baseService.get<UserNotificationMap>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserNotificationMapConstant.message.error.allFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Admin.NotificationMapConfig.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Notification Map', UserNotificationMapConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserNotificationMapConstant.message.error.deleteError);
      })
    );
  }
  get applicationUsers() {
    return this.adminDashboardService.getUsers();
  }
  get allNotifications() {
    return this.notificationConfigService.getAll();
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.adminGridSettings).pipe(
      map((resposne: any) => {
        return resposne?.viewUserNotificationMap.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
