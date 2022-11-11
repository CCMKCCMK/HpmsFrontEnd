import { Component, OnInit, Input } from '@angular/core';
import { MenuService } from 'app-hpms/services/menu.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { QrScannerService } from '@shared/app-hpms-qr-code/services/qr-scanner.service';
import { ChangePasswordService } from 'app-hpms/app-accounts/change-password/services/change-password.service';
import { RootROUTES } from 'app-hpms/constants/route.constant';
import { PermissionService } from 'app-hpms/services/permission.service';
@Component({
  selector: 'hpms-header',
  templateUrl: './hpms-header.component.html',
  styleUrls: ['./hpms-header.component.scss']
})
export class HpmsHeaderComponent implements OnInit {
  menuItems: any[];
  _activeMenuPath = '';
  collapsed = false;
  _showAbout = false;
  private masterDataRoute = RootROUTES[1]?.path;
  @Input() set activeMenu(value: string) {
    this._activeMenuPath = value;
  }
  @Input() enableScanner: boolean = true;
  constructor(
    private menuService: MenuService,
    private helperService: HelperService,
    private qrScannerService: QrScannerService,
    private permissionService: PermissionService,
    private changePasswordService: ChangePasswordService
  ) {}

  ngOnInit() {
    this.menuItems = this.menuService.getRootMenus();
  }
  onMenuClick(path: string) {
    const childRoute = this.menuService.getDefaultChildRoute(path);
    this._activeMenuPath = childRoute;
    this.helperService.redirectToURL(childRoute);
  }
  logout() {
    this.helperService.clearLocalStorage();
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }

  loadDashboard() {
    this.helperService.redirectToURL(GlobalConstant.hpmsDahboardHome);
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
  get hasMasterRoute(): boolean {
    return this._activeMenuPath?.indexOf(this.masterDataRoute) > -1;
  }
  get userName(): string {
    return this.helperService?.userName;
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
  get activeMenuPath() {
    return this._activeMenuPath;
  }
  get showAbout() {
    return this._showAbout;
  }
  OpenScanner($event: string) {
    this.qrScannerService.setOpenScannerCamera($event);
  }
}
