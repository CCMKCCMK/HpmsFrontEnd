import { Injectable } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { Observable } from 'rxjs';
import { Subject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApplicationMenuService } from './application-menu.service';

@Injectable({ providedIn: 'root' })
export class RouteAccessPermissionService {
  private routeName = '';
  private _hasPermission$ = new Subject<boolean>();
  constructor(private applicationMenuService: ApplicationMenuService) {}
  get hasRouteAccess$(): Observable<boolean> {
    return this._hasPermission$.asObservable();
  }
  resetRouteAccess() {
    this._hasPermission$.next(true);
  }
  setRouteAccess(routeName: string) {
    this.routeName = routeName;
    this.getMenus()
      .pipe(
        tap(menus => {
          let _hasPermission = true;
          for (let index = 0; index < menus.length; index++) {
            if (menus[index].path === this.routeName) {
              _hasPermission = true;
              break;
            }
            _hasPermission = this.hasRouteName(menus[index]);
            if (_hasPermission) {
              break;
            }
          }
          this._hasPermission$.next(_hasPermission);
        })
      )
      .subscribe();
  }
  private getMenus() {
    return this.applicationMenuService.applicationMenus();
  }
  private hasRouteName(routeData: RouteData) {
    if (routeData.path === this.routeName) {
      return true;
    }
    for (let index = 0; index < routeData.node.length; index++) {
      if (routeData.node[index].path === this.routeName) {
        return true;
      }
      if (routeData.node[index]?.node) {
        return this.hasRouteName(routeData.node[index]);
      }
    }
    return false;
  }
}
