import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { NotificationConfig } from './model/notification-config.model';
import { NotificationConfigService } from './services/notification-config.service';
import { Extension } from '@shared/extensions/extension';
import { NotificationConfigConstant } from './constants/notification-config.constant';
import { concatMap, filter } from 'rxjs/operators';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Component({
  selector: 'hpms-notification-config',
  templateUrl: './notification-config.component.html',
  styleUrls: ['./notification-config.component.scss'],
  providers: [NotificationConfigService]
})
export class NotificationConfigComponent extends BaseFields implements OnInit {
  allGridData: NotificationConfig[] = [];
  editData: NotificationConfig = <NotificationConfig>{};
  displayModal = false;
  constructor(private notificationConfigService: NotificationConfigService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as NotificationConfig;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          NotificationConfigConstant.message.confirmation.deleteHeader,
          NotificationConfigConstant.message.confirmation.message
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.notificationConfigService.delete(this.editData.ncid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.notificationConfigService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.notificationConfigService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <NotificationConfig>{};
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
