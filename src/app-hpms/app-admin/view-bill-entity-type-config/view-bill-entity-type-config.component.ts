import { Component, OnInit } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { BillEntityType } from './bill-entity-type-config/model/billEntityType';
import { Subscription } from 'rxjs';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BillEntityTypeConfigService } from './bill-entity-type-config/service/bill-entity-type-config.service';
import { concatMap, filter, map } from 'rxjs/operators';
import { PrescriptionManagementConstants } from '../prescription-management/constants/prescription-management.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Component({
  selector: 'hpms-view-bill-entity-type-config',
  templateUrl: './view-bill-entity-type-config.component.html',
  styleUrls: ['./view-bill-entity-type-config.component.scss']
})
export class ViewBillEntityTypeConfigComponent implements OnInit {
  allBillEntityType: BillEntityType[] = [];
  billEntityTypeColumnDefinition: GridColumns[] = [];
  editBillEntityType: BillEntityType = <BillEntityType>{};
  dialogResult: string;
  name: string;
  actionType = '';
  confirmationResult: string;
  confirmationSubscription: Subscription;
  operation = '';
  showModal = false;
  constructor(private billEntityTypeConfigService: BillEntityTypeConfigService, private confirmDialogService: ConfirmDialogService) {}

  ngOnInit(): void {
    this.billEntityTypeConfigService.getGridSettings().subscribe(columnConfigs => {
      this.billEntityTypeColumnDefinition = columnConfigs;
    });
    this.loadAllBillTypeEntityConfig().subscribe();
  }

  openBillTypeEntityDialog(isNew): void {
    this.showModal = false;
    if (isNew) {
      this.editBillEntityType = <BillEntityType>{};
    }
    this.showModal = true;
  }

  onGridBillEntityTypeRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.operation = PrescriptionManagementConstants.module.billTypeEntity;
    this.actionType = selectedRow.action;
    this.editBillEntityType = selectedRow.data as BillEntityType;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.billEntityTypeConfigService.delete(this.editBillEntityType.etid)),
          concatMap(() => this.loadAllBillTypeEntityConfig())
        )
        .subscribe();
      return;
    }
    this.openBillTypeEntityDialog(false);
  }

  onModalClose($event) {
    this.showModal = false;
  }
  private loadAllBillTypeEntityConfig() {
    this.allBillEntityType = [];
    return this.billEntityTypeConfigService.getAll().pipe(
      map(response => {
        this.allBillEntityType = response;
      })
    );
  }
}
