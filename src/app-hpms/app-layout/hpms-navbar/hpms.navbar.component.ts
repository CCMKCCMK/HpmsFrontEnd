import { Component, Input, OnInit } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-navbar',
  templateUrl: './hpms.navbar.component.html',
  styleUrls: ['./hpms.navbar.component.scss']
})
export class HpmsNavbarComponent {
  @Input() set toolBarItems(value: RouteData[]) {
    this._toolBarItems = value;
    if (this._toolBarItems && this._toolBarItems.length > 0) {
      this.setSelecteMenu(this._toolBarItems[0]);
    }
  }
  selectedMenuPath: any;
  _toolBarItems: RouteData[];
  menuItems: RouteData[] = [];
  constructor(private helperService: HelperService) {}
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
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }
}
