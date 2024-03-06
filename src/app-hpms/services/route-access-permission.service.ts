import { Injectable } from '@angular/core';
import { Extension } from '@shared/extensions/extension';
import { HelperService } from '@shared/services/helper.service';
import { UserScreenPermission } from 'app-hpms/app-permission/models/user-screen-permission.model';
import { RoutePermissionHelper } from 'app-hpms/app-permission/services/route-permission-helper.service';
import { UserScreenPermissionService } from 'app-hpms/app-permission/services/user-screen-permission.service';
import { StorageKey, UserActions } from 'app-hpms/constants/App.Enums';
import { Observable, of } from 'rxjs';
import { Subject } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class RouteAccessPermissionService extends RoutePermissionHelper {
  private _hasPermission$ = new Subject<boolean>();
  private userScreenPermissions: UserScreenPermission[] = [];
  constructor(private helperService: HelperService, private userScreenPermissionService: UserScreenPermissionService) {
    super();
  }
  get hasRouteAccess$(): Observable<boolean> {
    return this._hasPermission$.asObservable();
  }
  resetRouteAccess() {
    this._hasPermission$.next(true);
  }

  setRouteAccess(routeName: string) {
    if (this.helperService.isSpecialUser) {
      this._hasPermission$.next(true);
      return;
    }
    if (!this.flatRouteItems || this.flatRouteItems.length === 0) {
      this.setMenus();
    }
    const hasRoute =
      this.flatRouteItems && this.flatRouteItems.some(x => x?.path?.indexOf(routeName) > -1 || x.title?.indexOf(routeName) > -1);
    if (!hasRoute) {
      this._hasPermission$.next(false);
    }
  }
  hasValidUserActionPermission(routeName: string, userAction: string) {
    if (this.helperService.isSpecialUser) {
      return of(true);
    }
    if (!this.flatRouteItems || this.flatRouteItems.length === 0) {
      this.setMenus();
    }
    const hasRoute =
      this.flatRouteItems && this.flatRouteItems.some(x => x?.path?.indexOf(routeName) > -1 || x.title?.indexOf(routeName) > -1);
    if (!hasRoute) {
      return of(false);
    }
    if (this.userScreenPermissions?.length > 0) {
      return of(this.hasUserActionAccess(routeName, userAction));
    }
    return this.userScreenPermissionService
      .getMenusByUserLoginEmail(this.helperService.getLocalStorage(StorageKey.LoginUserEmailId), true)
      .pipe(
        map((userScreenPermissions: UserScreenPermission[]) => {
          if (Extension.isValidObject(userScreenPermissions)) {
            this.userScreenPermissions = userScreenPermissions;
          }
          return this.hasUserActionAccess(routeName, userAction);
        })
      );
  }
  private hasUserActionAccess(routePath: string, userAction: string) {
    if (userAction?.toLowerCase() === UserActions.Create) {
      const writeAccess = this.userScreenPermissions?.some(x => x.routePath?.indexOf(routePath) > -1 && x.writeAccess);
      return writeAccess;
    }
    if (userAction?.toLowerCase() === UserActions.Edit) {
      const editAccess = this.userScreenPermissions?.some(x => x.routePath?.indexOf(routePath) > -1 && x.editAccess);
      return editAccess;
    }
    if (userAction?.toLowerCase() === UserActions.Delete) {
      const deleteAccess = this.userScreenPermissions?.some(x => x.routePath?.indexOf(routePath) > -1 && x.deleteAccess);
      return deleteAccess;
    }
    return false;
  }
  private setMenus() {
    const menus = this.helperService.userMenus;
    if (menus) {
      this.convertHierarchyRouteToFlattRoute(menus);
    }
  }
}
