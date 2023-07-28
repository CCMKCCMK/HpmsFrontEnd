import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { Ward } from '../model/ward.model';
import { HospitalWardService } from './services/hospital-ward.service';

@Component({
  selector: 'hpms-ward',
  templateUrl: './ward.component.html',
  styleUrls: ['./ward.component.scss'],
  providers: [HospitalWardService]
})
export class WardComponent extends BaseFields implements OnInit {
  contextMenuItems = [];
  allGridData: Ward[] = [];
  allHospitalBlocks: Ward[] = [];
  editItem: Ward = <Ward>{};
  displayModal: boolean = false;
  constructor(private hospitalWardService: HospitalWardService, private confirmDialogService: ConfirmDialogService) {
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
    this.editItem = selectedRow.data as Ward;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.hospitalWardService.delete(this.editItem.wardid))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this.openDialog(true);
  }
  loadHospitalFloors() {
    this.allGridData = [];
    this.hospitalWardService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isEdit): void {
    if (!isEdit) {
      this.editItem = <Ward>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadDefault();
    }
  }

  private defineGridConfig() {
    this.hospitalWardService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.loadHospitalFloors();
  }
}
