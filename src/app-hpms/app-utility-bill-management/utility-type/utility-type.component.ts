import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { UtilityMasterService } from '../services/utility-master.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { filter, concatMap } from 'rxjs/operators';
import { UtilityServiceMaster } from '../model/utility-service-master';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Component({
  selector: 'hpms-utility-type',
  templateUrl: './utility-type.component.html',
  styleUrls: ['./utility-type.component.scss']
})
export class UtilityTypeComponent extends BaseFields implements OnInit {
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  allGridData: UtilityServiceMaster[] = [];
  editData: UtilityServiceMaster = <UtilityServiceMaster>{};
  displayModal = false;
  constructor(private utilityMasterService: UtilityMasterService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as UtilityServiceMaster;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.utilityMasterService.delete(this.editData.id))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <UtilityServiceMaster>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
  private loadDefaults() {
    this.filterValue = '';
    this.utilityMasterService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.utilityMasterService.all().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
