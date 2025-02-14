import { Injectable } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { RoutePermissionHelper } from 'app-hpms/app-permission/services/route-permission-helper.service';
@Injectable({ providedIn: 'root' })
export class MenuService extends RoutePermissionHelper {
  constructor(private helperService: HelperService) {
    super();
  }

  get menus(): RouteData[] {
    const userMenus = this.helperService.userMenus;
    return userMenus;
  }
  getModuleMenus(rootUrl: string): RouteData[] {
    if (!rootUrl) {
      return [];
    }
    const nestedMenus = this.menus?.find(menu => rootUrl.indexOf(menu.path) > -1);
    if (!nestedMenus) {
      return [];
    }
    return nestedMenus?.node;
  }
  getRootMenus(): RouteData[] {
    return this.menus;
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
      defaultRouteFromPermissionedItem = GlobalConstant.loginHome;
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
      defaultRouteFromPermissionedItem = defaultRouteFromPermissionedItem;
    } else {
      defaultRouteFromPermissionedItem = GlobalConstant.loginHome;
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
