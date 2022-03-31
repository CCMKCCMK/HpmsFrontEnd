import { UserRolePermissionConstants } from './../components/role-permission-mapping/constants/user-role-permission.constant';
import { UserRoleMenuPermission } from '../components/role-permission-mapping/model/user-role-menu-permission.model';
import { Injectable } from '@angular/core';
import { AdminDashboardService } from './../../app-admin/services/admin-dashboard.service';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { catchError, filter, map } from 'rxjs/operators';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable } from 'rxjs';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
@Injectable()
export class UserRoleMappingService {
  constructor(
    private adminDashboardService: AdminDashboardService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  getRoles() {
    return this.adminDashboardService.getRoles();
  }
  save(roleName: string, selectedMenus: RouteData[]) {
    const data = this.getSavePermissionMap(roleName, selectedMenus);
    return this.baseService.post(ApiUrl.Permission.UserRoleMenuPermission.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Permission', UserRolePermissionConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserRolePermissionConstants.message.error.saveError);
      })
    );
  }
  getMenusByRoleName(roleName: string): Observable<UserRoleMenuPermission[]> {
    const url = ApiUrl.Permission.UserRoleMenuPermission.getAll;
    +roleName;
    return this.baseService.get<UserRoleMenuPermission[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, UserRolePermissionConstants.message.error.fetchError);
      })
    );
  }
  private getSavePermissionMap(roleName: string, selectMenus: RouteData[]) {
    const data: UserRoleMenuPermission[] = [];
    selectMenus.forEach(item => {
      if (item.path) {
        data.push({ roleName: roleName, permId: 0, routePath: item.path, isSelected: item.isSelected });
      }
    });
    return data;
  }
}
