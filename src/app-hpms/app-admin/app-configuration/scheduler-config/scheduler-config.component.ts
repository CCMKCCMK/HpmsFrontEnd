import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap } from 'rxjs/operators';
import { SchedulerConfig } from './model/scheduler-config.model';
import { SchedulerConfigService } from './services/scheduler-config.service';
import { Extension } from '@shared/extensions/extension';
import { SchedulerConfigConstant } from './constants/scheduler-config-constants';
@Component({
  selector: 'hpms-scheduler-config',
  templateUrl: './scheduler-config.component.html',
  styleUrls: ['./scheduler-config.component.scss'],
  providers: [SchedulerConfigService]
})
export class SchedulerConfigComponent extends BaseFields implements OnInit {
  allGridData: SchedulerConfig[] = [];
  editData: SchedulerConfig = <SchedulerConfig>{};
  displayModal = false;
  constructor(private schedulerConfigService: SchedulerConfigService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as SchedulerConfig;
    if (selectedRow.action === SchedulerConfigConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(SchedulerConfigConstant.message.confirmation.deleteHeader, SchedulerConfigConstant.message.confirmation.message)
        .pipe(
          filter(value => value),
          concatMap(() => this.schedulerConfigService.delete(this.editData.shid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.schedulerConfigService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.schedulerConfigService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <SchedulerConfig>{};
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
