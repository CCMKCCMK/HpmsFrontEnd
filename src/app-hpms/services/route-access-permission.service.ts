import { Injectable } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { RoutePermissionHelper } from 'app-hpms/app-permission/services/route-permission-helper.service';
import { Observable } from 'rxjs';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RouteAccessPermissionService extends RoutePermissionHelper {
  private _hasPermission$ = new Subject<boolean>();
  constructor(private helperService: HelperService) {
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
    const hasRoute = this.flatRouteItems && this.flatRouteItems.some(x => x.path === routeName || x.title === routeName);
    if (!hasRoute) {
      this._hasPermission$.next(false);
    }
  }
  private setMenus() {
    const menus = this.helperService.getUserMenus();
    if (menus) {
      this.convertHierarchyRouteToFlattRoute(menus);
    }
  }
}
