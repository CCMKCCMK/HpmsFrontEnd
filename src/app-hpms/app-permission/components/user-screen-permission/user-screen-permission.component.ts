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
  optionKeys: AppSelectOptionKeys = { valueField: 'loginId', textField: 'name' };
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
    this.userScreenPermissionService.getMenusByUserId(this.selectedUser.loginId).subscribe(userScreenPermissions => {
      if (Extension.isValidObject(userScreenPermissions)) {
        this.dataSource = userScreenPermissions;
        this.updateScreenNames();
      }
    });
  }
  savePermission() {
    this.dataSource.forEach(item => {
      item.userId = this.selectedUser?.loginId;
    });
    this.userScreenPermissionService.save(this.dataSource).subscribe();
  }
  get disableSave() {
    const hasAnyPermission = this.dataSource && this.dataSource.some(x => x.editAccess || x.readAccess || x.writeAccess || x.deleteAccess);
    return !this.selectedUser || !hasAnyPermission;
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
