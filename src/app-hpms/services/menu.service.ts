import { Injectable } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Injectable({ providedIn: 'root' })
export class MenuService {
  private menuItems: RouteData[];
  constructor(private helperService: HelperService) {}
  set menus(menus: RouteData[]) {
    this.menuItems = menus;
  }
  get menus(): RouteData[] {
    return this.menuItems;
  }
  getModuleMenus(rootUrl: string): RouteData[] {
    const menus = this.menus || this.helperService.getUserMenus();
    const nestedMenus = menus.find(menu => rootUrl.indexOf(menu.path) > -1);
    return nestedMenus?.node;
  }
  getRootMenus(): RouteData[] {
    const menus = this.menus || this.helperService.getUserMenus();
    return menus;
  }
  get defaultRoute() {
    const rootMenu = this.getRootMenus();
    return rootMenu.length > 0 ? rootMenu[0]?.path : GlobalConstant.loginRoute;
  }
}
