import { Component, Input, OnInit } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-navbar',
  templateUrl: './hpms.navbar.component.html',
  styleUrls: ['./hpms.navbar.component.scss']
})
export class HpmsNavbarComponent {
  @Input() parentPath: string;
  @Input() set toolBarItems(value: RouteData[]) {
    this._toolBarItems = value;
    if (this._toolBarItems && this._toolBarItems.length > 0) {
      this.redirectToDefaultRouteOn(this._toolBarItems[0]);
      this.setSelectedMenu(this._toolBarItems[0]);
    }
  }
  selectedMenuPath: any;
  _toolBarItems: RouteData[];
  menuItems: RouteData[] = [];
  constructor(private helperService: HelperService, private instantNotificationSignalRService: InstantNotificationSignalRService) {}
  get toolBarItems() {
    return this._toolBarItems;
  }
  isActiveTab(menu: RouteData): boolean {
    return this.selectedMenuPath === menu.path;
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
  private redirectToDefaultRouteOn(menu: RouteData) {
    const defaultRoute = menu?.node?.length > 0 ? menu.node[0]?.path : menu?.path;
    this.helperService.redirectToURL(defaultRoute);
  }
}
