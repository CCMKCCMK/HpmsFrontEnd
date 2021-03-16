import { UserPermissionConstants } from './../components/user-permission-mapping/constants/user-permission.constants';
import { UserMenuPermission } from '../components/user-permission-mapping/model/user-menu-permission';
import { Injectable } from '@angular/core';
import { AdminDashboardService } from './../../app-admin/services/admin-dashboard.service';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { catchError, map } from 'rxjs/operators';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable } from 'rxjs';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
@Injectable()
export class UserMappingService {
  constructor(
    private adminDashboardService: AdminDashboardService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  getUsers() {
    return this.adminDashboardService.getUsers();
  }
  save(userId: number, selectedMenus: RouteData[]) {
    const data = this.getSavePermissionMap(userId, selectedMenus);
    return this.baseService.post(ApiUrl.Permission.UserMenuPermission.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Permission', UserPermissionConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.saveError);
      })
    );
  }
  getMenusByUserId(userId): Observable<UserMenuPermission[]> {
    return this.baseService.get<UserMenuPermission[]>(ApiUrl.Permission.UserMenuPermission.getAll + userId).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.fetchError);
      })
    );
  }
  private getSavePermissionMap(userId: number, selectedMenus: RouteData[]) {
    const data: UserMenuPermission[] = [];
    selectedMenus.forEach(item => {
      if (item.path) {
        data.push({ userId: userId, permId: 0, routePath: item.path, isSelected: item.isSelected });
      }
    });
    return data;
  }
}
