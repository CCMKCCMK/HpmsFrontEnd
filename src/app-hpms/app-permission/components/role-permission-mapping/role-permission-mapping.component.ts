import { UserRoleMappingService } from './../../services/user-role-mapping.service';
import { Component, OnInit } from '@angular/core';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Role } from 'app-hpms/app-admin/admin/role/Role';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { UserRoleMenuPermission } from './model/user-role-menu-permission.model';
import { forkJoin } from 'rxjs';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePermissionHelper } from 'app-hpms/app-permission/services/route-permission-helper.service';
import { ApplicationMenuService } from 'app-hpms/services/application-menu.service';

@Component({
  selector: 'hpms-role-permission-mapping',
  templateUrl: './role-permission-mapping.component.html',
  styleUrls: ['./role-permission-mapping.component.scss']
})
export class RolePermissionMappingComponent extends RoutePermissionHelper implements OnInit {
  optionKeys: AppSelectOptionKeys = { valueField: 'roleId', textField: 'roleName' };
  roleList: Role[];
  private defaultSelectedMenus: UserRoleMenuPermission[] = [];
  private selectedRole: Role;
  selectedMenus: RouteData[] = [];
  dataSource: RouteData[] = [];
  private loadMenuList = false;

  private maxHierarchyDepth = 4;
  constructor(
    private userRoleMappingService: UserRoleMappingService,
    private applicationMenuService: ApplicationMenuService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    super();
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.rpermissionHome);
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
    this.selectedRole = $event;
    this.userRoleMappingService.getMenusByRoleName(this.selectedRole.roleName).subscribe(defaultSelectedMenus => {
      this.loadMenuList = true;
      if (defaultSelectedMenus && defaultSelectedMenus.length > 0) {
        setTimeout(() => {
          this.defaultSelectedMenus = defaultSelectedMenus.filter(x => x.isSelected);
          this.selectedMenus = defaultSelectedMenus;
        }, 300);
      }
    });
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
    const selectedMenuItems = this.selectedMenus?.filter(x => x?.level !== 1 && x?.level !== 2);
    this.userRoleMappingService.save(this.selectedRole.roleName, selectedMenuItems).subscribe();
  }
  get disableSave() {
    return !this.selectedRole || !this.selectedMenus || this.selectedMenus.length === 0;
  }
  private loadDefaults() {
    forkJoin([this.applicationMenuService.applicationMenus(), this.userRoleMappingService.getRoles()]).subscribe(response => {
      this.dataSource = response[0];
      this.roleList = response[1];
      this.loadMenuList = true;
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
