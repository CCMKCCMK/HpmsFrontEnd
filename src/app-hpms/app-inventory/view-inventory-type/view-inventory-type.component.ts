import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap } from 'rxjs/operators';
import { InventoryTypeConstant } from './constants/inventory-type.constant';
import { InventoryType } from './model/inventory-type.model';
import { InventoryTypeService } from './services/inventory-type.service';

@Component({
  selector: 'hpms-view-inventory-type',
  templateUrl: './view-inventory-type.component.html',
  styleUrls: ['./view-inventory-type.component.scss'],
  providers: [InventoryTypeService]
})
export class ViewInventoryTypeComponent extends BaseFields implements OnInit {
  allGridData: InventoryType[] = [];
  editData: InventoryType = <InventoryType>{};
  displayModal = false;
  constructor(private inventoryTypeService: InventoryTypeService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as InventoryType;
    if (selectedRow.action === InventoryTypeConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          InventoryTypeConstant.message.confirmation.inventoryTypeDeleteHeader,
          InventoryTypeConstant.message.confirmation.inventoryTypeMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.inventoryTypeService.delete(this.editData.ivytypeid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.inventoryTypeService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.inventoryTypeService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <InventoryType>{};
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
