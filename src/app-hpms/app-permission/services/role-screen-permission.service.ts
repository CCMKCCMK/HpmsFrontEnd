import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { UserPermissionConstants } from '../components/user-permission-mapping/constants/user-permission.constants';
import { RoleScreenPermission } from '../models/role-screen-permission.model';

@Injectable({ providedIn: 'root' })
export class RoleScreenPermissionService {
  constructor(
    private adminDashboardService: AdminDashboardService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  getRoles() {
    return this.adminDashboardService.getRoles();
  }
  save(data: RoleScreenPermission[]) {
    return this.baseService.post(ApiUrl.Permission.RoleScreenPermission.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Permission', UserPermissionConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.saveError);
      })
    );
  }
  getMenusByRole(roleId: string): Observable<RoleScreenPermission[]> {
    const url = ApiUrl.Permission.RoleScreenPermission.all + roleId;
    return this.baseService.get<RoleScreenPermission[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.fetchError);
      })
    );
  }
  getRoleScreenRoutePaths(): RoleScreenPermission[] {
    const roleScreenPermissions: RoleScreenPermission[] = [];
    for (let item in RoutePaths) {
      roleScreenPermissions.push({
        hprspid: 0,
        routepath: item,
        screenName: RoutePaths[item],
        deleteAccess: false,
        editAccess: false,
        readAccess: false,
        writeAccess: false,
        roleid: ''
      });
    }
    return roleScreenPermissions;
  }
}
