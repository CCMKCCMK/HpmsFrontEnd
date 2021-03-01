import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Subject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApplicationMenuService } from './application-menu.service';

@Injectable({ providedIn: 'root' })
export class RouteAccessPermissionService {
  private _hasPermission$ = new Subject<boolean>();
  constructor(private applicationMenuService: ApplicationMenuService) {}
  get hasRouteAccess$(): Observable<boolean> {
    return this._hasPermission$.asObservable();
  }
  resetRouteAccess() {
    this._hasPermission$.next(true);
  }
  setRouteAccess(routeName: string) {
    this.getMenus()
      .pipe(
        tap(menus => {
          let menusString = JSON.stringify(menus);
          menusString = menusString.toLowerCase();
          routeName = '"' + 'path' + '":"' + +routeName + '"';
          if (!(menusString.indexOf(routeName.toLowerCase()) > -1)) {
            this._hasPermission$.next(false);
          }
        })
      )
      .subscribe();
  }
  private getMenus() {
    return this.applicationMenuService.applicationMenus();
  }
}
