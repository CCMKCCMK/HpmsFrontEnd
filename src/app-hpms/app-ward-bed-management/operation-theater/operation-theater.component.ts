import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { OperationTheater } from '../model/operation-theater.model';
import { OperationTheaterService } from './services/operation-theater.service';

@Component({
  selector: 'hpms-operation-theater',
  templateUrl: './operation-theater.component.html',
  styleUrls: ['./operation-theater.component.scss'],
  providers: [OperationTheaterService]
})
export class OperationTheaterComponent extends BaseFields implements OnInit {
  allGridData: OperationTheater[] = [];
  editItem: OperationTheater = <OperationTheater>{};
  displayModal: boolean = false;
  contextMenuItems = [];
  constructor(private operationTheaterService: OperationTheaterService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadDefault();
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as OperationTheater;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.operationTheaterService.delete(this.editItem.optid))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this.openDialog(true);
  }
  loadHospitalBlocks() {
    this.allGridData = [];
    this.operationTheaterService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isEdit: boolean): void {
    if (!isEdit) {
      this.editItem = <OperationTheater>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    this.displayModal = false;
    this.loadDefault();
  }

  private defineGridConfig() {
    this.operationTheaterService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.loadHospitalBlocks();
  }
}
