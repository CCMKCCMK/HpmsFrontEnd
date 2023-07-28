import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { HospitalBlock } from '../model/hospital-block.model';
import { HospitalBlockService } from './services/hospital-block.service';

@Component({
  selector: 'hpms-hospital-block',
  templateUrl: './hospital-block.component.html',
  styleUrls: ['./hospital-block.component.scss'],
  providers: [HospitalBlockService]
})
export class HospitalBlockComponent extends BaseFields implements OnInit {
  contextMenuItems = [];
  allGridData: HospitalBlock[] = [];
  editItem: HospitalBlock = <HospitalBlock>{};
  displayModal: boolean = false;
  constructor(private hospitalBlockService: HospitalBlockService, private confirmDialogService: ConfirmDialogService) {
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
    this.editItem = selectedRow.data as HospitalBlock;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.hospitalBlockService.delete(this.editItem.blockid))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this.openDialog(true);
  }
  loadHospitalBlocks() {
    this.allGridData = [];
    this.hospitalBlockService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isEdit: boolean): void {
    if (!isEdit) {
      this.editItem = <HospitalBlock>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    this.displayModal = false;
    this.loadDefault();
  }

  private defineGridConfig() {
    this.hospitalBlockService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.loadHospitalBlocks();
  }
}
