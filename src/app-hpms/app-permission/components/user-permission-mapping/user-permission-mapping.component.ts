import { UserMappingService } from './../../services/user-mapping.service';
import { DoctorRegistration } from './../../../app-admin/admin/user-registration/DoctorRegistration';
import { Component, OnInit } from '@angular/core';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { delay, tap } from 'rxjs/operators';
import { UserMenuPermission } from './model/user-menu-permission';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuTreeService } from 'app-hpms/app-permission/services/menu-tree.service';
import { forkJoin } from 'rxjs';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePermissionHelper } from 'app-hpms/app-permission/services/route-permission-helper.service';

@Component({
  selector: 'hpms-user-permission-mapping',
  templateUrl: './user-permission-mapping.component.html',
  styleUrls: ['./user-permission-mapping.component.scss'],
  providers: [MenuTreeService]
})
export class UserPermissionMappingComponent extends RoutePermissionHelper implements OnInit {
  optionKeys: AppSelectOptionKeys = { valueField: 'loginAddress', textField: 'name' };
  userList: DoctorRegistration[];
  selectedMenus: RouteData[] = [];
  dataSource: RouteData[] = [];
  private defaultSelectedMenus: UserMenuPermission[] = [];
  private selectedUser: DoctorRegistration;
  private loadMenuList = false;
  private maxHierarchyDepth = 4;
  constructor(
    private userMappingService: UserMappingService,
    private menuTreeService: MenuTreeService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    super();
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.upermissionHome);
  }

  ngOnInit(): void {
    this.loadDefaults();
  }
  OnSelectedItemChange($event) {
    this.loadMenuList = false;
    this.defaultSelectedMenus = [];
    if (!$event) {
      setTimeout(() => {
        this.loadMenuList = true;
      }, 300);
      return;
    }
    this.selectedUser = $event;

    this.userMappingService
      .getMenusByLoginEmailId(this.selectedUser.loginAddress)
      .pipe(
        tap(defaultSelectedMenus => {
          if (defaultSelectedMenus && defaultSelectedMenus?.length > 0) {
            this.defaultSelectedMenus = defaultSelectedMenus.filter(x => x.isSelected);
          }
        }),
        delay(300)
      )
      .subscribe(() => (this.loadMenuList = true));
  }
  get hasData() {
    return this.loadMenuList;
  }
  get selectedMenusOnLoad() {
    return this.defaultSelectedMenus;
  }
  selectedItemChange($event) {
    this.selectedMenus = $event;
  }

  savePermission() {
    if (this.disableSave) {
      return;
    }
    this.updateSelectedMenusBeforeSave();
    this.userMappingService.save(this.selectedUser.loginAddress, this.selectedMenus).subscribe();
  }
  get disableSave() {
    return !this.selectedUser || !this.selectedMenus || this.selectedMenus.length === 0;
  }
  private loadDefaults() {
    forkJoin([this.menuTreeService.getMenus(), this.userMappingService.getUsers()]).subscribe(response => {
      this.dataSource = response[0];
      this.userList = response[1];
      this.loadMenuList = true;
      this.convertHierarchyRouteToFlattRoute(this.dataSource);
    });
  }
  private updateSelectedMenusBeforeSave() {
    for (let index = 0; index < this.maxHierarchyDepth; index++) {
      this.updateSelectedMenus();
    }
  }
  private updateSelectedMenus() {
    if (!this.selectedMenus || this.selectedMenus.length === 0) {
      return;
    }
    this.selectedMenus.forEach(selectedMenu => {
      const parentNode = this.flatRouteItems.find(x => x?.path === selectedMenu?.path);
      const parentExists = this.selectedMenus.some(x => x.path === parentNode?.parentPath);
      if (!parentExists) {
        this.selectedMenus.push({
          path: parentNode?.parentPath,
          isSelected: false
        });
      }
    });
  }
}
