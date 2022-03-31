import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { UserScreenPermission } from 'app-hpms/app-permission/models/user-screen-permission.model';
import { UserScreenPermissionService } from 'app-hpms/app-permission/services/user-screen-permission.service';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { tap } from 'rxjs/operators';
@Injectable({ providedIn: 'root' })
export class ScreenPermissionValidatorService {
  userScreenPermissions: UserScreenPermission[] = [];
  constructor(
    private userScreenPermissionService: UserScreenPermissionService,
    private helperService: HelperService,
    private router: Router
  ) {}
  initOnLoad() {
    const userId = this.helperService.getLocalStorage(StorageKey.UserId);
    return this.userScreenPermissionService.getMenusByUserLoginEmail(userId).pipe(
      tap(permissions => {
        this.userScreenPermissions = permissions;
      })
    );
  }

  get hasEditAccess(): boolean {
    if (this.helperService.isSpecialUser) {
      return this.helperService.isSpecialUser;
    }
    if (this.userScreenPermissions) {
      const hasPermission = this.userScreenPermissions.some(x => this.currentRouteUrl.indexOf(x.routePath) > -1 && x?.editAccess);
      return hasPermission;
    }
    return false;
  }
  get hasDeleteAccess(): boolean {
    if (this.helperService.isSpecialUser) {
      return this.helperService.isSpecialUser;
    }
    if (this.userScreenPermissions) {
      const hasPermission = this.userScreenPermissions.some(x => this.currentRouteUrl.indexOf(x.routePath) > -1 && x?.deleteAccess);
      return hasPermission;
    }
    return false;
  }
  get hasReadAccess(): boolean {
    if (this.helperService.isSpecialUser) {
      return this.helperService.isSpecialUser;
    }
    if (this.userScreenPermissions) {
      const hasPermission = this.userScreenPermissions.some(x => this.currentRouteUrl.indexOf(x.routePath) > -1 && x?.readAccess);
      return hasPermission;
    }
    return false;
  }
  get hasWriteAccess(): boolean {
    if (this.helperService.isSpecialUser) {
      return this.helperService.isSpecialUser;
    }
    if (this.userScreenPermissions) {
      const hasPermission = this.userScreenPermissions.some(x => this.currentRouteUrl.indexOf(x.routePath) > -1 && x?.writeAccess);
      return hasPermission;
    }
    return false;
  }
  private get currentRouteUrl(): string {
    const urlInfo = this.router.url || '';
    return urlInfo;
  }
}
