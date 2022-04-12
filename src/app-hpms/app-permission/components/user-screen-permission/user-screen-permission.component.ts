import { Component, OnInit } from '@angular/core';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { Extension } from '@shared/extensions/extension';
import { DoctorRegistration } from 'app-hpms/app-admin/admin/user-registration/DoctorRegistration';
import { UserScreenPermission } from 'app-hpms/app-permission/models/user-screen-permission.model';
import { UserScreenPermissionService } from 'app-hpms/app-permission/services/user-screen-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-user-screen-permission',
  templateUrl: './user-screen-permission.component.html',
  styleUrls: ['./user-screen-permission.component.scss']
})
export class UserScreenPermissionComponent implements OnInit {
  optionKeys: AppSelectOptionKeys = { valueField: 'email', textField: 'name' };
  userList: DoctorRegistration[];
  dataSource: UserScreenPermission[] = [];
  private selectedUser: DoctorRegistration;
  constructor(private userScreenPermissionService: UserScreenPermissionService) {}

  ngOnInit(): void {
    this.loadDefaults();
  }
  OnSelectedItemChange($event) {
    this.selectedUser = $event;
    this.dataSource = this.userScreenPermissionService.getUserScreenRoutePaths();
    this.userScreenPermissionService.getMenusByUserLoginEmail(this.selectedUser.email).subscribe(userScreenPermissions => {
      if (Extension.isValidObject(userScreenPermissions)) {
        this.dataSource = userScreenPermissions;
        this.updateScreenNames();
      }
    });
  }
  savePermission() {
    this.dataSource.forEach(item => {
      item.loginEmailId = this.selectedUser?.email;
    });
    this.userScreenPermissionService.save(this.dataSource).subscribe();
  }
  get disableSave() {
    const hasAnyPermission = this.dataSource && this.dataSource.some(x => x.editAccess || x.readAccess || x.writeAccess || x.deleteAccess);
    return !this.selectedUser || !hasAnyPermission;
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
    this.userScreenPermissionService.getUsers().subscribe(response => {
      this.userList = response;
    });
  }
  private updateScreenNames() {
    this.dataSource.forEach(item => {
      item['screenName'] = RoutePaths[item?.routePath];
    });
  }
}
