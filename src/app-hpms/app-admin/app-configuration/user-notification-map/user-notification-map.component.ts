import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { UserNotificationMap } from './model/user-notification-map.model';
import { UserNotificationMapService } from './services/user-notification-map.service';
import { UserNotificationMapConstant } from './constants/user-notification-map.constant';
import { NotificationConfigService } from '../notification-config/services/notification-config.service';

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
  constructor(private UuerNotificationMapService: UserNotificationMapService, private confirmDialogService: ConfirmDialogService) {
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
          concatMap(() => this.UuerNotificationMapService.delete(this.editData.mapid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.UuerNotificationMapService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.UuerNotificationMapService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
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
