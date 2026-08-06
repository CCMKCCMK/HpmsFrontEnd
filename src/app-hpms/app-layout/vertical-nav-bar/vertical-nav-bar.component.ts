import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { MenuService } from 'app-hpms/services/menu.service';
@Component({
  selector: 'hpms-vertical-nav-bar',
  templateUrl: './vertical-nav-bar.component.html',
  styleUrls: ['./vertical-nav-bar.component.scss']
})
export class VerticalNavBarComponent {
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

  onMenuClick(menu: RouteData) {
    this.helperService.redirectToURL(GlobalConstant.hpmsLayout + '/' + menu?.path);
    this.setSelecteMenu(menu);
  }
  setSelecteMenu(menu: RouteData) {
    this.selectedMenuPath = menu?.path;
  }

  get hideNavBar(): boolean {
    return window.location.href?.indexOf('dashboard') > -1 || this.parentPath?.indexOf('dashboard') > -1;
  }
  logout() {
    this.helperService.clearLocalStorage();
    this.instantNotificationSignalRService.stop();
    this.helperService.logOut(GlobalConstant.loginHome);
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
          const toolBarItems = this.menuService.getModuleMenus(this.parentPath);
          this.validateMenuAndSet(toolBarItems);
        }
      }
    } else {
      this.validateMenuAndSet(value);
    }
    this.syncActiveSelectedTab();
  }

  private syncActiveSelectedTab() {
    if (!this._toolBarItems || !this._toolBarItems.length) return;
    const currentUrl = this.router?.url || window.location?.hash || '';
    let matchedItem: RouteData = null;

    this._toolBarItems.forEach(item => {
      if (item?.node?.length > 0) {
        const subMatch = item.node.find(n => n?.path && currentUrl.includes(n.path));
        if (subMatch && !matchedItem) {
          matchedItem = subMatch;
        }
      }
      if (item?.path && currentUrl.includes(item.path) && !matchedItem) {
        matchedItem = item;
      }
    });

    if (matchedItem) {
      this.setSelecteMenu(matchedItem);
    } else if (this._toolBarItems[0]?.node?.[0]) {
      this.setSelecteMenu(this._toolBarItems[0].node[0]);
    }
  }

  private validateMenuAndSet(toolBarItems: RouteData[]) {
    toolBarItems = toolBarItems?.filter(x => x?.node?.length > 0);
    this._toolBarItems = toolBarItems;
  }

  private redirectToDefaultRouteOn(menu: RouteData) {
    const defaultRoute = menu?.node?.length > 0 ? menu.node[0]?.path : menu?.path;
    this.helperService.redirectToURL(GlobalConstant.hpmsLayout + '/' + defaultRoute);
  }
}
