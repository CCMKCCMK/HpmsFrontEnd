import { Component, OnInit, Input } from '@angular/core';
import { MenuService } from 'app-hpms/services/menu.service';
import { HelperService } from '@shared/services/helper.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-sidebar',
  templateUrl: './hpms.sidebar.component.html',
  styleUrls: ['./hpms.sidebar.component.scss']
})
export class HpmsSidebarComponent implements OnInit {
  menuItems: any[];
  _activeMenuPath = '';
  collapsed = false;
  @Input() mobileViewToolBarItems: RouteData[] = [];
  @Input() set activeMenu(value: string) {
    this._activeMenuPath = value;
  }
  constructor(private menuService: MenuService, private helperService: HelperService) {}

  ngOnInit() {
    this.menuItems = this.menuService.getRootMenus();
  }
  onMenuClick(path: string) {
    this._activeMenuPath = path;
    this.helperService.redirectToURL(path);
  }
  logout() {
    this.helperService.clearLocalStorage();
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }
  get activeMenuPath() {
    return this._activeMenuPath;
  }
}
