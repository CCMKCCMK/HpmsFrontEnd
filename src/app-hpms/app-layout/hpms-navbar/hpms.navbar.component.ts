import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { MenuService } from 'app-hpms/services/menu.service';

@Component({
  selector: 'hpms-navbar',
  templateUrl: './hpms.navbar.component.html',
  styleUrls: ['./hpms.navbar.component.scss']
})
export class HpmsNavbarComponent {
  @Input() parentPath: string;
  @Input() set toolBarItems(value: RouteData[]) {
    this.setNavMenus(value);
  }
  selectedMenuPath: any;
  _toolBarItems: RouteData[];
  menuItems: RouteData[] = [];
  constructor(
    private router: Router,
    private helperService: HelperService,
    public menuService: MenuService,
    private instantNotificationSignalRService: InstantNotificationSignalRService
  ) {}
  get toolBarItems() {
    return this._toolBarItems;
  }
  isActiveTab(menu: RouteData): boolean {
    return this.selectedMenuPath === menu.path;
  }

  redirectToRoute(menu: RouteData) {
    if (menu.level !== 1 && menu.level !== 2) {
    }
    this.selectedMenuPath = menu?.path;
  }
  setSelectedMenu(menu: RouteData) {
    this.selectedMenuPath = menu?.path;
  }
  onMenuClick(menu: RouteData) {
    this.helperService.redirectToURL(menu?.path);
  }
  logout() {
    this.helperService.clearLocalStorage();
    this.instantNotificationSignalRService.stop();
    this.helperService.logOut(GlobalConstant.loginRoute);
  }
  private setNavMenus(value: RouteData[]) {
    if (value?.length === 0) {
      if (!this.parentPath) {
        let urlSegments = this.router?.url?.split('/').filter(x => x);
        if (urlSegments?.length === 0) {
          urlSegments = window.location?.hash?.split('/');
        }
        if (urlSegments?.length > 1) {
          this.parentPath = urlSegments[1];
          this._toolBarItems = this.menuService.getModuleMenus(this.parentPath);
        }
      }
    } else {
      this._toolBarItems = value;
      //Redirect to default on menu click
      this.redirectToDefaultRouteOn(this._toolBarItems[0]?.node[0]);
    }
    if (this._toolBarItems && this._toolBarItems.length > 0) {
      this.setSelectedMenu(this._toolBarItems[0]?.node[0]);
    }
  }
  private redirectToDefaultRouteOn(menu: RouteData) {
    const defaultRoute = menu?.node?.length > 0 ? menu.node[0]?.path : menu?.path;
    this.helperService.redirectToURL(defaultRoute);
  }
}
