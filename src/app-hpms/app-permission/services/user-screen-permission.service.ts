import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { UserPermissionConstants } from '../components/user-permission-mapping/constants/user-permission.constants';
import { UserScreenPermission } from '../models/user-screen-permission.model';
import { RoutePermissionHelper } from './route-permission-helper.service';

@Injectable({ providedIn: 'root' })
export class UserScreenPermissionService extends RoutePermissionHelper {
  constructor(
    private adminDashboardService: AdminDashboardService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {
    super();
  }
  getUsers() {
    return this.adminDashboardService.getUsers();
  }
  save(data: UserScreenPermission[]) {
    return this.baseService.post(ApiUrl.Permission.UserScreenPermission.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Permission', UserPermissionConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.saveError);
      })
    );
  }
  getMenusByUserLoginEmail(loginEmailId: string, fromValidator?: boolean): Observable<UserScreenPermission[]> {
    const url = ApiUrl.Permission.UserScreenPermission.all + loginEmailId;
    return this.baseService.get<UserScreenPermission[]>(url).pipe(
      catchError(err => {
        return fromValidator ? of([]) : this.helperService.catchHttpError(err, UserPermissionConstants.message.error.fetchError);
      })
    );
  }
}
