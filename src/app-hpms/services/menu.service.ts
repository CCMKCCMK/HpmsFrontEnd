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
    const routeData = rootMenu[0];
    let defaultRouteFromPermissionedItem = '';
    const rootModelPath = routeData.path;
    defaultRouteFromPermissionedItem = this.getDefaultPath(routeData);
    if (defaultRouteFromPermissionedItem) {
      defaultRouteFromPermissionedItem = rootModelPath + '/' + defaultRouteFromPermissionedItem;
    } else {
      defaultRouteFromPermissionedItem = GlobalConstant.loginRoute;
    }

    return defaultRouteFromPermissionedItem;
  }
  getDefaultChildRoute(rootModulePath: string) {
    const childMenus = this.getModuleMenus(rootModulePath);
    let defaultRouteFromPermissionedItem = '';
    childMenus.forEach(menu => {
      if (!defaultRouteFromPermissionedItem) {
        defaultRouteFromPermissionedItem = this.getDefaultPath(menu);
      }
    });
    if (defaultRouteFromPermissionedItem) {
      defaultRouteFromPermissionedItem = rootModulePath + '/' + defaultRouteFromPermissionedItem;
    } else {
      defaultRouteFromPermissionedItem = GlobalConstant.loginRoute;
    }

    return defaultRouteFromPermissionedItem;
  }
  private getDefaultPath(routeData: RouteData) {
    if (!routeData.node) {
      return routeData.path;
    }
    for (let index = 0; index < routeData.node.length; index++) {
      if (!(routeData?.node[index]?.path.toLowerCase().indexOf('fake') > -1)) {
        return routeData?.node[index]?.path;
      }
      if (routeData.node[index]?.node) {
        return this.getDefaultPath(routeData.node[index]);
      }
    }
    return '';
  }
}
