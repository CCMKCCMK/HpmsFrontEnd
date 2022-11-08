import { Component, OnInit } from '@angular/core';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Extension } from '@shared/extensions/extension';
import { Role } from 'app-hpms/app-admin/admin/role/Role';
import { RoleScreenPermission } from 'app-hpms/app-permission/models/role-screen-permission.model';
import { RoleScreenPermissionService } from 'app-hpms/app-permission/services/role-screen-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-role-screen-permission',
  templateUrl: './role-screen-permission.component.html',
  styleUrls: ['./role-screen-permission.component.scss']
})
export class RoleScreenPermissionComponent implements OnInit {
  optionKeys: AppSelectOptionKeys = { valueField: 'roleId', textField: 'roleName' };
  roleList: Role[];
  dataSource: RoleScreenPermission[] = [];
  private selectedRole: Role;
  constructor(private roleScreenPermissionService: RoleScreenPermissionService) {}

  ngOnInit(): void {
    this.loadDefaults();
  }
  OnSelectedItemChange($event) {
    this.selectedRole = $event;
    this.dataSource = this.roleScreenPermissionService.getRoleScreenRoutePaths();
    this.roleScreenPermissionService.getMenusByRole(this.selectedRole.roleName).subscribe(userScreenPermissions => {
      if (Extension.isValidObject(userScreenPermissions)) {
        this.dataSource = userScreenPermissions;
        this.updateScreenNames();
      }
    });
  }
  savePermission() {
    this.dataSource.forEach(item => {
      item.roleid = this.selectedRole?.roleName;
    });
    this.roleScreenPermissionService.save(this.dataSource).subscribe();
  }
  get disableSave() {
    const hasAnyPermission = this.dataSource && this.dataSource.some(x => x.editAccess || x.readAccess || x.writeAccess || x.deleteAccess);
    return !this.selectedRole || !hasAnyPermission;
  }
  changeReadAll($event) {
    const value = $event?.target?.checked;
    this.checkAllByKey('readAccess', value);
  }
  changeWriteAll($event) {
    const value = $event?.target?.checked;
    this.checkAllByKey('writeAccess', value);
  }
  changeDeleteAll($event) {
    const value = $event?.target?.checked;
    this.checkAllByKey('deleteAccess', value);
  }
  changeEditAll($event) {
    const value = $event?.target?.checked;
    this.checkAllByKey('editAccess', value);
  }
  private checkAllByKey(key: string, checkStatus: boolean) {
    this.dataSource.forEach(item => {
      item[key] = checkStatus;
    });
  }
  private loadDefaults() {
    this.roleScreenPermissionService.getRoles().subscribe(response => {
      this.roleList = response;
    });
  }
  private updateScreenNames() {
    this.dataSource.forEach(item => {
      item['screenName'] = RoutePaths[item?.routepath];
    });
  }
}
