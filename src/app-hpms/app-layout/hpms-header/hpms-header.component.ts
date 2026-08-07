import { Component, EventEmitter, OnInit, Output, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { MenuService } from 'app-hpms/services/menu.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { QrScannerService } from '@shared/app-hpms-qr-code/services/qr-scanner.service';
import { ChangePasswordService } from 'app-hpms/app-accounts/change-password/services/change-password.service';
import { RootROUTES } from 'app-hpms/constants/route.constant';
import { PermissionService } from 'app-hpms/services/permission.service';
import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
import { GlobalPatientSearchService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/global-patient-search.service';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { PatientManagementActions } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/constant/patient-registration.constant';

export interface BreadcrumbItem {
  label: string;
  path?: string;
  icon?: string;
}

@Component({
  selector: 'hpms-header',
  templateUrl: './hpms-header.component.html',
  styleUrls: ['./hpms-header.component.scss']
})
export class HpmsHeaderComponent implements OnInit, OnDestroy {
  @Output() headerNavClick = new EventEmitter<string>();
  _menuItems: any[];
  _activeChildMenuPath = '';
  collapsed = false;
  _showAbout = false;
  searchKey: any;
  keyword = 'text';
  currentBreadcrumbs: BreadcrumbItem[] = [];

  private masterDataRoute = RootROUTES[1]?.path;
  private _patientDdl: PatientDropdown[] = [];
  private selectedPatient: PatientDropdown;
  private _displayPatientModal: boolean;
  private routerSub: Subscription;
  private globalRoutes = [GlobalConstant.hpmsAdmin,
  GlobalConstant.hpmsHospitalHome,
  GlobalConstant.hpmsPatient,
  GlobalConstant.hpmsBilling,
  GlobalConstant.hpmsInventory,
  GlobalConstant.hpmsPurchase,
  GlobalConstant.hpmsPermission,
  GlobalConstant.hpmsReportDesigner,
  GlobalConstant.hpmsWard,
  GlobalConstant.hpmsScheduler

  ]

  constructor(
    private menuService: MenuService,
    private helperService: HelperService,
    private router: Router,
    private qrScannerService: QrScannerService,
    private permissionService: PermissionService,
    private changePasswordService: ChangePasswordService,
    private screenPermissionValidatorService: ScreenPermissionValidatorService,
    private globalPatientSearchService: GlobalPatientSearchService
  ) {
    this.subscribeActiveMenu();
  }

  ngOnInit(): void {
    this._menuItems = this.helperService.userMenus;
    this.updateBreadcrumbsFromUrl(this.router.url);

    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateBreadcrumbsFromUrl(event.urlAfterRedirects || event.url);
      });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }

  toggleHamburgerMenu() {
    const container = document.querySelector('.main-container, clr-main-container');
    if (container) {
      container.classList.toggle('open-hamburger-menu');
    }
  }
  toggleOverflowMenu() {
    const container = document.querySelector('.main-container, clr-main-container');
    if (container) {
      container.classList.toggle('open-overflow-menu');
    }
  }
  onMenuClick(path: string) {
    const childRoute = this.menuService.getDefaultChildRoute(path);
    this.headerNavClick.emit(path);
    this._activeChildMenuPath = childRoute;
    if (childRoute) {
      const targetRoute = childRoute.includes(GlobalConstant.hpmsLayout)
        ? childRoute
        : GlobalConstant.hpmsLayout + '/' + childRoute;
      this.helperService.redirectToURL(targetRoute);
    }
  }

  onBreadcrumbClick(crumb: BreadcrumbItem) {
    const isGlobalRoute = this.globalRoutes?.find(x => crumb.path === x);
    if (crumb.path && !isGlobalRoute) {
      this.helperService.redirectToURL(crumb.path);
    }
  }

  private updateBreadcrumbsFromUrl(url: string) {
    if (!url) return;
    const userMenus = this.helperService.userMenus || [];
    const breadcrumbs: BreadcrumbItem[] = [];

    const rootMenu = userMenus.find(menu => url.indexOf(menu.path) > -1 || (menu.path && url.includes(menu.path)));

    if (rootMenu) {
      this._activeChildMenuPath = rootMenu.path;
      breadcrumbs.push({
        label: rootMenu.title || (rootMenu as any).name || 'Module',
        icon: 'folder',
        path: rootMenu.path
      });

      const moduleNodes = this.menuService.getModuleMenus(rootMenu.path) || rootMenu.node || [];
      const childMenu = moduleNodes.find(node => url.indexOf(node.path) > -1 || (node.path && url.includes(node.path)));

      if (childMenu) {
        breadcrumbs.push({
          label: childMenu.title || (childMenu as any).name,
          icon: 'file',
          path: childMenu.path
        });
      } else {
        const segments = url.split('?')[0].split('#')[0].split('/').filter(Boolean);
        const lastSegment = segments[segments.length - 1];
        if (lastSegment && lastSegment !== rootMenu.path && lastSegment !== 'hpmsLayout') {
          const friendlyName = this.formatSegmentName(lastSegment);
          breadcrumbs.push({
            label: friendlyName,
            icon: 'file'
          });
        }
      }
    } else {
      const segments = url.split('?')[0].split('#')[0].split('/').filter(Boolean);
      const lastSegment = segments[segments.length - 1] || 'Dashboard';
      breadcrumbs.push({
        label: this.formatSegmentName(lastSegment),
        icon: 'applications'
      });
    }

    this.currentBreadcrumbs = breadcrumbs;
  }

  private formatSegmentName(segment: string): string {
    if (!segment) return '';
    const result = segment
      .replace(/([A-Z])/g, ' $1')
      .replace(/[-_]/g, ' ')
      .trim();
    return result.charAt(0).toUpperCase() + result.slice(1);
  }
  logout() {
    this.helperService.clearLocalStorage();
    this.helperService.logOut(GlobalConstant.loginHome);
  }

  loadDashboard() {
    this.helperService.redirectToURL(GlobalConstant.hpmsDahboardHome);
    //this.headerMenuService.setActiveRoute(GlobalConstant.hpmsDahboardHome);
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

  selectEvent(item: PatientDropdown) {
    this.selectedPatient = item;
    this._displayPatientModal = true;
  }

  onChangeSearch(val: string) {
    if (val && val?.length > 2) {
      this.globalPatientSearchService.getPatientList(val).subscribe(ddlData => {
        this._patientDdl = ddlData;
      });
    }
    // fetch remote data from here
    // And reassign the 'data' which is binded to 'data' property.
  }

  onFocused(e) {
    // do something when input is focused
  }
  onModalClose($event) {
    this._displayPatientModal = false;
  }
  onActionClick(patientManagementActions: PatientManagementActions) {
    let routeParam = [];
    switch (patientManagementActions) {
      case PatientManagementActions.Details:
        routeParam = [GlobalConstant.hpmsLayout + '/patientHome/patientRegistration', this.selectedPatient?.value];
        break;
      case PatientManagementActions.Booking:
        routeParam = [GlobalConstant.hpmsLayout + '/patientHome/patientBooking', this.selectedPatient?.value, 0];
        break;
      case PatientManagementActions.History:
        routeParam = [GlobalConstant.hpmsLayout + '/patientHome/patientHistory', this.selectedPatient?.value];
        break;
    }
    this._displayPatientModal = false;
    this.helperService.redirectToRouteWithParam(routeParam);
  }
  get patientModalTitle(): string {
    return 'Choose Action For ' + this.selectedPatient?.text;
  }
  get displayPatientModal(): boolean {
    return this._displayPatientModal;
  }
  get hasMasterRoute(): boolean {
    return this._activeChildMenuPath?.indexOf(this.masterDataRoute) > -1;
  }
  get userName(): string {
    return this.helperService?.userName;
  }
  get hasPatientBookingAccess(): boolean {
    return this.screenPermissionValidatorService.hasPatientBookingAccess;
  }
  get patientDdl(): PatientDropdown[] {
    return this._patientDdl;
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
  get menuItems() {
    return this._menuItems;
  }
  get activeMenuPath() {
    return this._activeChildMenuPath;
  }
  get showAbout() {
    return this._showAbout;
  }
  OpenScanner($event: string) {
    this.qrScannerService.setOpenScannerCamera($event);
  }
  private subscribeActiveMenu() {
    // this.activeMenuSub = this.headerMenuService.activeRoutePath$
    //   .pipe(filter(x => Boolean(x)))
    //   .subscribe(routePath => (this._activeChildMenuPath = routePath));
  }
}
