import { Component, OnDestroy } from '@angular/core';
import { MenuService } from 'app-hpms/services/menu.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { QrScannerService } from '@shared/app-hpms-qr-code/services/qr-scanner.service';
import { ChangePasswordService } from 'app-hpms/app-accounts/change-password/services/change-password.service';
import { RootROUTES } from 'app-hpms/constants/route.constant';
import { PermissionService } from 'app-hpms/services/permission.service';
import { HeaderMenuService } from '../services/header-menu.service';
import { delay, filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
@Component({
  selector: 'hpms-header',
  templateUrl: './hpms-header.component.html',
  styleUrls: ['./hpms-header.component.scss']
})
export class HpmsHeaderComponent implements OnDestroy {
  _menuItems: any[];
  _activeMenuPath = '';
  collapsed = false;
  _showAbout = false;
  private _displayHeader = false;
  private masterDataRoute = RootROUTES[1]?.path;
  private activeMenuSub: Subscription;
  private displayHeaderSub: Subscription;
  constructor(
    private headerMenuService: HeaderMenuService,
    private menuService: MenuService,
    private helperService: HelperService,
    private qrScannerService: QrScannerService,
    private permissionService: PermissionService,
    private changePasswordService: ChangePasswordService,
    private screenPermissionValidatorService: ScreenPermissionValidatorService
  ) {
    this.subscribeActiveMenu();
  }
  onMenuClick(path: string) {
    const childRoute = this.menuService.getDefaultChildRoute(path);
    this.headerMenuService.setActiveRoute(path);
    this._activeMenuPath = childRoute;
    //this.helperService.redirectToURL(childRoute);
  }
  logout() {
    this._displayHeader = false;
    this.headerMenuService.displayHeaderNav(false);
    this.helperService.clearLocalStorage();
    this.helperService.logOut(GlobalConstant.loginRoute);
  }

  loadDashboard() {
    this.helperService.redirectToURL(GlobalConstant.hpmsDahboardHome);
    this.headerMenuService.setActiveRoute(GlobalConstant.hpmsDahboardHome);
  }
  about() {
    this._showAbout = false;
    setTimeout(() => {
      this._showAbout = true;
    }, 500);
  }
  changePassword() {
    this.changePasswordService.displayChangePassword(true);
  }
  getTitleForFloatingButton(title: string) {
    return title ? title.substring(0, 3) : '';
  }
  get hasMasterRoute(): boolean {
    return this._activeMenuPath?.indexOf(this.masterDataRoute) > -1;
  }
  get userName(): string {
    return this.helperService?.userName;
  }
  get hasPatientBookingAccess(): boolean {
    return this.screenPermissionValidatorService.hasPatientBookingAccess;
  }

  get isDoctor(): boolean {
    return this.permissionService.isDoctor;
  }
  get isAdmin(): boolean {
    return this.permissionService.isAdmin;
  }
  get isStaffNurse(): boolean {
    return this.permissionService.isStaffNurse;
  }
  get isPatient(): boolean {
    return this.permissionService.isPatient;
  }
  get isSpecialUser(): boolean {
    return this.helperService.isSpecialUser;
  }

  get displayHeader() {
    return this._displayHeader;
  }
  get menuItems() {
    return this._menuItems;
  }
  get activeMenuPath() {
    return this._activeMenuPath;
  }
  get showAbout() {
    return this._showAbout;
  }
  OpenScanner($event: string) {
    this.qrScannerService.setOpenScannerCamera($event);
  }
  private subscribeActiveMenu() {
    this.activeMenuSub = this.headerMenuService.activeRoutePath$
      .pipe(filter(x => Boolean(x)))
      .subscribe(routePath => (this._activeMenuPath = routePath));
    this.displayHeaderSub = this.headerMenuService.displayHeaderNav$.pipe(delay(1000)).subscribe(x => {
      this._displayHeader = x;
      this._menuItems = this.helperService.userMenus;
    });
  }
  ngOnDestroy(): void {
    if (this.activeMenuSub) {
      this.activeMenuSub?.unsubscribe();
    }
    if (this.displayHeaderSub) {
      this.displayHeaderSub?.unsubscribe();
    }
  }
}
