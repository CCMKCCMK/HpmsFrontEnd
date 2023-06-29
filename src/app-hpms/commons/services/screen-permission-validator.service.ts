import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { RoleScreenPermission } from 'app-hpms/app-permission/models/role-screen-permission.model';
import { UserScreenPermission } from 'app-hpms/app-permission/models/user-screen-permission.model';
import { RoleScreenPermissionService } from 'app-hpms/app-permission/services/role-screen-permission.service';
import { UserScreenPermissionService } from 'app-hpms/app-permission/services/user-screen-permission.service';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { forkJoin, of } from 'rxjs';
import { tap } from 'rxjs/operators';
@Injectable({ providedIn: 'root' })
export class ScreenPermissionValidatorService {
  userScreenPermissions: UserScreenPermission[] = [];
  roleScreenPermissions: RoleScreenPermission[] = [];
  constructor(
    private userScreenPermissionService: UserScreenPermissionService,
    private roleScreenPermissionService: RoleScreenPermissionService,
    private headerMenuService: HeaderMenuService,
    private helperService: HelperService,
    private router: Router
  ) {}
  initOnLoad() {
    this.headerMenuService.displayHeaderNav(true);
    if (this.helperService.isSpecialUser) {
      return of([]);
    }
    const userId = this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
    const userRole = this.helperService.getLocalStorage(StorageKey.UserRole);
    return forkJoin([
      this.userScreenPermissionService.getMenusByUserLoginEmail(userId, true),
      this.roleScreenPermissionService.getMenusByRole(userRole, true)
    ]).pipe(
      tap(permissions => {
        this.userScreenPermissions = permissions?.length > 0 ? permissions[0] : [];
        this.roleScreenPermissions = permissions?.length >= 1 ? permissions[1] : [];
      })
    );
  }

  get hasEditAccess(): boolean {
    return this.getAssignedPermission(this.currentRouteUrl, 'editAccess');
  }
  get hasDeleteAccess(): boolean {
    return this.getAssignedPermission(this.currentRouteUrl, 'deleteAccess');
  }
  get hasReadAccess(): boolean {
    return this.getAssignedPermission(this.currentRouteUrl, 'readAccess');
  }
  get hasWriteAccess(): boolean {
    return this.getAssignedPermission(this.currentRouteUrl, 'writeAccess');
  }
  get hasPatientBookingAccess(): boolean {
    const bookingUrl = 'patientBooking';
    const bookingAccess = this.getAssignedPermission(bookingUrl, 'writeAccess');
    return bookingAccess;
  }
  private get currentRouteUrl(): string {
    const urlInfo = this.router.url || '';
    return urlInfo;
  }
  private getAssignedPermission(currentRouteUrl: string, accessKey: string) {
    if (this.helperService.isSpecialUser) {
      return this.helperService.isSpecialUser;
    }
    if (this.userScreenPermissions?.length > 0) {
      const hasUserScreenPermission = this.userScreenPermissions.some(x => currentRouteUrl.indexOf(x.routePath) > -1 && x[accessKey]);
      return hasUserScreenPermission;
    }
    if (this.roleScreenPermissions?.length > 0) {
      const hasRoleScreenPermission = this.roleScreenPermissions.some(x => currentRouteUrl.indexOf(x.routepath) > -1 && x[accessKey]);
      return hasRoleScreenPermission;
    }
    return false;
  }
}
