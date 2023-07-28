import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { HospitalBlock } from '../model/hospital-block.model';
import { HospitalFloor } from '../model/hospital-floor.model';
import { HospitalFloorService } from './services/hospital-floor.service';

@Component({
  selector: 'hpms-hospital-floor',
  templateUrl: './hospital-floor.component.html',
  styleUrls: ['./hospital-floor.component.scss'],
  providers: [HospitalFloorService]
})
export class HospitalFloorComponent extends BaseFields implements OnInit {
  allGridData: HospitalFloor[] = [];
  allHospitalBlocks: HospitalBlock[] = [];
  editItem: HospitalFloor = <HospitalFloor>{};
  displayModal: boolean = false;
  contextMenuItems = [];
  constructor(private hospitalFloorService: HospitalFloorService, private confirmDialogService: ConfirmDialogService) {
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
    this.editItem = selectedRow.data as HospitalFloor;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.hospitalFloorService.delete(this.editItem.floorid))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this.openDialog(true);
  }
  loadHospitalFloors() {
    this.allGridData = [];
    this.hospitalFloorService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isEdit: boolean): void {
    if (!isEdit) {
      this.editItem = <HospitalFloor>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    this.displayModal = false;
    this.loadDefault();
  }

  private defineGridConfig() {
    this.hospitalFloorService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.loadHospitalFloors();
  }
}
