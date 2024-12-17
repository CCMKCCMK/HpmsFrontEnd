import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { UserNotificationMap } from './model/user-notification-map.model';
import { UserNotificationMapService } from './services/user-notification-map.service';
import { UserNotificationMapConstant } from './constants/user-notification-map.constant';
import { NotificationConfigService } from '../notification-config/services/notification-config.service';
import { UserRegistration } from 'app-hpms/commons/model/user-registration.model';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'hpms-user-notification-map',
  templateUrl: './user-notification-map.component.html',
  styleUrls: ['./user-notification-map.component.scss'],
  providers: [UserNotificationMapService, NotificationConfigService]
})
export class UserNotificationMapComponent extends BaseFields implements OnInit {
  allGridData: UserNotificationMap[] = [];
  editData: UserNotificationMap = <UserNotificationMap>{};
  displayModal = false;

  private _allUsers: UserRegistration[] = [];
  constructor(
    private userNotificationMapService: UserNotificationMapService,
    private confirmDialogService: ConfirmDialogService,
    private adminDashboardService: AdminDashboardService
  ) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as UserNotificationMap;
    if (selectedRow.action === UserNotificationMapConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          UserNotificationMapConstant.message.confirmation.deleteHeader,
          UserNotificationMapConstant.message.confirmation.message
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.userNotificationMapService.delete(this.editData.mapid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.userNotificationMapService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    forkJoin([this.adminDashboardService.getUsers(), this.userNotificationMapService.getAll()]).subscribe(response => {
      this._allUsers = Extension.isValidObject(response[0]) ? response[0] : [];
      this.allGridData = Extension.isValidObject(response[1]) ? response[1] : [];
      if (this.allGridData) {
        this.allGridData.forEach(mappedItem => {
          const userInfo = this._allUsers?.find(x => x?.loginAddress === mappedItem?.loginEmailId);
          if (userInfo) {
            mappedItem.userName = userInfo?.name;
          }
        });
      }
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <UserNotificationMap>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
}
