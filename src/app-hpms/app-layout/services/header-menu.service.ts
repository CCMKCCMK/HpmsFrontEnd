import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class HeaderMenuService {
  protected _activeRoutePath = new Subject<string>();
  protected _displayHeaderNav = new Subject<boolean>();
  setActiveRoute(routePath: string) {
    this._activeRoutePath.next(routePath);
    this.displayHeaderNav(true);
  }
  displayHeaderNav(value: boolean) {
    this._displayHeaderNav.next(value);
  }
  get displayHeaderNav$(): Observable<boolean> {
    return this._displayHeaderNav.asObservable();
  }
  get activeRoutePath$(): Observable<string> {
    return this._activeRoutePath.asObservable();
  }
}
