import { RouteData } from 'app-hpms/commons/model/route-data.model';

export class RoutePermissionHelper {
  flatRouteItems: RouteData[] = [];
  convertHierarchyRouteToFlattRoute(dataSource: RouteData[]) {
    this.flatRouteItems = [];
    dataSource.forEach(menu => {
      this.flattenRouteData(menu);
    });
  }
  private flattenRouteData(menuData: RouteData) {
    if (menuData) {
      this.flatRouteItems.push({ path: menuData?.path, parentPath: menuData?.parentPath, title: menuData?.title });
      if (menuData.node && menuData.node.length > 0) {
        menuData.node.forEach(nodeData => {
          this.flatRouteItems.push({ path: nodeData?.path, parentPath: nodeData?.parentPath, title: nodeData?.title });
          if (nodeData.node && nodeData.node.length > 0) {
            for (let index = 0; index < nodeData.node.length; index++) {
              this.flattenRouteData(nodeData.node[index]);
            }
          }
        });
      }
    }
  }
}
