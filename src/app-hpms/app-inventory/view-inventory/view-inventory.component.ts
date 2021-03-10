import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap } from 'rxjs/operators';
import { InventoryConstant } from './constants/inventory.constant';
import { InventoryManagement } from './model/inventory-management.model';
import { InventoryManagementService } from './services/inventory-management.service';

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
  constructor(private inventoryManagementService: InventoryManagementService, private confirmDialogService: ConfirmDialogService) {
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
    this.openDialog(false);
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
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <InventoryManagement>{};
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
