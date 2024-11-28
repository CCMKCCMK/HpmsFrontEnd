import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { Ward } from '../model/ward.model';
import { HospitalWardService } from './services/hospital-ward.service';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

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
  constructor(
    private hospitalWardService: HospitalWardService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private confirmDialogService: ConfirmDialogService,
    private helperService: HelperService
  ) {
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
    switch (this.actionType) {
      case GlobalMessageConstants.action.delete: {
        this.confirmDialogService
          .confirmDialog(
            GlobalMessageConstants.message.confirmation.deleteHeader,
            GlobalMessageConstants.message.confirmation.deleteMessage
          )
          .pipe(
            filter(value => value),
            concatMap(() => this.hospitalWardService.delete(this.editItem.wardid))
          )
          .subscribe(() => this.loadDefault());
        return;
      }
      case ContextMenuConstants.Ids.WardDetails:
        this.helperService.redirectToRouteWithParam([
          GlobalConstant.hpmsLayout + '/hpmsWard/editBed',
          this.editItem?.blockId,
          this.editItem?.floorid,
          this.editItem?.wardid,
          this.editItem?.maxbeds,
          this.editItem?.wardtype,
          this.editItem?.chargeperday,
          true
        ]);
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
    this.contextMenuItems = this.hpmsContextMenuService.HospitalWards;
    this.loadHospitalFloors();
  }
}
