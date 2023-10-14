import { Component, Input } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-vertical-nav-bar',
  templateUrl: './vertical-nav-bar.component.html',
  styleUrls: ['./vertical-nav-bar.component.scss']
})
export class VerticalNavBarComponent {
  @Input() parentPath: string;
  @Input() set toolBarItems(value: RouteData[]) {
    this._toolBarItems = value;
    if (this._toolBarItems && this._toolBarItems.length > 0) {
      this.setSelecteMenu(this._toolBarItems[0]);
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
  setSelecteMenu(menu: RouteData) {
    this.selectedMenuPath = menu?.path;
  }
  logout() {
    this.helperService.clearLocalStorage();
    this.instantNotificationSignalRService.stop();
    this.helperService.logOut(GlobalConstant.loginRoute);
  }
}
