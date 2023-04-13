import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { Observable } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { UserPermissionConstants } from '../components/user-permission-mapping/constants/user-permission.constants';
import { UserScreenPermission } from '../models/user-screen-permission.model';
import { ApplicationMenuService } from 'app-hpms/services/application-menu.service';
import { RoutePermissionHelper } from './route-permission-helper.service';

@Injectable({ providedIn: 'root' })
export class UserScreenPermissionService extends RoutePermissionHelper {
  constructor(
    private applicationMenuService: ApplicationMenuService,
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
  getMenusByUserLoginEmail(loginEmailId: string): Observable<UserScreenPermission[]> {
    const url = ApiUrl.Permission.UserScreenPermission.all + loginEmailId;
    return this.baseService.get<UserScreenPermission[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, UserPermissionConstants.message.error.fetchError);
      })
    );
  }

  getUserScreenRoutePaths(): UserScreenPermission[] {
    const userScreenPermissions: UserScreenPermission[] = [];
    for (let item in RoutePaths) {
      userScreenPermissions.push({
        hpspId: 0,
        routePath: item,
        screenName: RoutePaths[item],
        loginEmailId: '',
        deleteAccess: false,
        editAccess: false,
        readAccess: false,
        writeAccess: false
      });
    }
    return userScreenPermissions;
  }

  // getUserScreenRoutePaths(): Observable<any[]> {
  //   const userScreenPermissions: UserScreenPermission[] = [];
  //   return this.applicationMenuService.applicationMenus().pipe(
  //     tap(datsSource => {
  //       this.convertHierarchyRouteToFlattRoute(datsSource);
  //       for (let item in RoutePaths) {
  //         const menuItem = datsSource?.find(x => x?.path === item);
  //         userScreenPermissions.push({
  //           hpspId: 0,
  //           routePath: item,
  //           screenName: menuItem?.title,
  //           loginEmailId: '',
  //           deleteAccess: false,
  //           editAccess: false,
  //           readAccess: false,
  //           writeAccess: false
  //         });
  //       }
  //     }),
  //     map(() => {
  //       return userScreenPermissions;
  //     })
  //   );
  // }
}
