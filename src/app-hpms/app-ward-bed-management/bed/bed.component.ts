import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { Bed } from '../model/bed.model';
import { HospitalBedService } from './services/hospital-bed.service';

@Component({
  selector: 'hpms-bed',
  templateUrl: './bed.component.html',
  styleUrls: ['./bed.component.scss'],
  providers: [HospitalBedService]
})
export class BedComponent extends BaseFields implements OnInit {
  allGridData: Bed[] = [];
  allHospitalBlocks: Bed[] = [];
  editItem: Bed = <Bed>{};
  displayModal: boolean = false;
  constructor(private hospitalBedService: HospitalBedService, private confirmDialogService: ConfirmDialogService) {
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
    this.editItem = selectedRow.data as Bed;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.hospitalBedService.delete(this.editItem.wardid))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    this.openDialog(true);
  }
  loadHospitalFloors() {
    this.allGridData = [];
    this.hospitalBedService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
  openDialog(isEdit): void {
    if (!isEdit) {
      this.editItem = <Bed>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    this.displayModal = false;
    this.loadDefault();
  }

  private defineGridConfig() {
    this.hospitalBedService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.loadHospitalFloors();
  }
}
