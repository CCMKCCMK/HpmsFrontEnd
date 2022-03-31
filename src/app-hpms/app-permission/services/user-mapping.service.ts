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
  save(loginEmailId: string, selectedMenus: RouteData[]) {
    const data = this.getSavePermissionMap(loginEmailId, selectedMenus);
    return this.baseService.post(ApiUrl.Permission.UserMenuPermission.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Permission', UserPermissionConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.saveError);
      })
    );
  }
  getMenusByLoginEmailId(loginEmailId: string): Observable<UserMenuPermission[]> {
    const url = ApiUrl.Permission.UserMenuPermission.getAll + loginEmailId;
    return this.baseService.get<UserMenuPermission[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.fetchError);
      })
    );
  }
  private getSavePermissionMap(loginEmailId: string, selectedMenus: RouteData[]) {
    const data: UserMenuPermission[] = [];
    selectedMenus.forEach(item => {
      if (item.path) {
        data.push({ loginEmailId: loginEmailId, permId: 0, routePath: item.path, isSelected: item.isSelected });
      }
    });
    return data;
  }
}
