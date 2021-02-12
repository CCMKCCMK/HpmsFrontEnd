import { UserRoleMappingService } from './../../services/user-role-mapping.service';
import { Component, OnInit } from '@angular/core';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Role } from 'app-hpms/app-admin/admin/role/Role';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { UserRoleMenuPermission } from './model/user-role-menu-permission.model';
import { MenuTreeService } from 'app-hpms/app-permission/services/menu-tree.service';
import { forkJoin } from 'rxjs';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-role-permission-mapping',
  templateUrl: './role-permission-mapping.component.html',
  styleUrls: ['./role-permission-mapping.component.scss'],
  providers: [MenuTreeService]
})
export class RolePermissionMappingComponent implements OnInit {
  optionKeys: AppSelectOptionKeys = { valueField: 'roleId', textField: 'roleName' };
  roleList: Role[];
  private defaultSelectedMenus: UserRoleMenuPermission[] = [];
  private selectedRole: Role;
  selectedMenus: RouteData[] = [];
  dataSource: RouteData[] = [];
  private loadMenuList = false;
  constructor(
    private userRoleMappingService: UserRoleMappingService,
    private menuTreeService: MenuTreeService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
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
    this.userRoleMappingService.getMenusByRoleId(this.selectedRole.roleId).subscribe(defaultSelectedMenus => {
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
  private loadDefaults() {
    forkJoin([this.menuTreeService.getMenus(), this.userRoleMappingService.getRoles()]).subscribe(response => {
      this.dataSource = response[0];
      this.roleList = response[1];
      this.loadMenuList = true;
    });
  }
  selectedItemChange($event) {
    this.selectedMenus = $event;
  }
  savePermission() {
    if (this.disableSave) {
      return;
    }
    this.userRoleMappingService.save(this.selectedRole.roleId, this.selectedMenus).subscribe();
  }
  get disableSave() {
    return !this.selectedRole || !this.selectedMenus || this.selectedMenus.length === 0;
  }
}
