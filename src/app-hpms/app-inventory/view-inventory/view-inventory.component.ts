import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { filter, concatMap } from 'rxjs/operators';
import { InventoryConstant } from './constants/inventory.constant';
import { InventoryManagement } from './model/inventory-management.model';
import { InventoryManagementService } from './services/inventory-management.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-view-inventory',
  templateUrl: './view-inventory.component.html',
  styleUrls: ['./view-inventory.component.scss'],
  providers: [InventoryManagementService]
})
export class ViewInventoryComponent extends BaseFields implements OnInit {
  allGridData: InventoryManagement[] = [];
  editData: InventoryManagement = <InventoryManagement>{};
  displayModal = false;
  contextMenuItems = [];
  constructor(
    private inventoryManagementService: InventoryManagementService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.FileManager;
    this.defineGridConfig();
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as InventoryManagement;
    if (selectedRow.action === InventoryConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          InventoryConstant.message.confirmation.inventoryDeleteHeader,
          InventoryConstant.message.confirmation.inventoryMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.inventoryManagementService.delete(this.editData.ivytypeid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.DownloadFile) {
      this.downloadFile();
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew): void {
    const id = isNew ? 0 : this.editData?.inventoryid;
    this.helperService.redirectToRouteWithParam([GlobalConstant.hpmsLayout + '/hpmsInventory/inventoryhome', id]);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
  private downloadFile() {
    const fileCsvPaths = this.editData?.invoicepath;
    if (!fileCsvPaths) {
      this.snackBarService.errorNotification('', InventoryConstant.message.error.fileNotFound);
      return;
    }
    var splitPath = fileCsvPaths.split(',');
    if (splitPath.length > 0) {
      splitPath.forEach(filePath => {
        if (filePath && filePath.length > 5) {
          this.inventoryManagementService.download(filePath);
        }
      });
    }
  }
  private defineGridConfig() {
    this.inventoryManagementService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.inventoryManagementService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
