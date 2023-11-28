import { Component, OnInit } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { DrugFrequency } from '../prescription-management/model/drug-frequency.model';
import { Subscription } from 'rxjs';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DrugFrequencyService } from '../prescription-management/services/drug-frequency.service';
import { concatMap, filter, map } from 'rxjs/operators';
import { PrescriptionManagementConstants } from '../prescription-management/constants/prescription-management.constant';

@Component({
  selector: 'hpms-view-drug-frequency',
  templateUrl: './view-drug-frequency.component.html',
  styleUrls: ['./view-drug-frequency.component.scss']
})
export class ViewDrugFrequencyComponent implements OnInit {
  allDrugFrequency: DrugFrequency[] = [];
  editDrugFrequency: DrugFrequency = <DrugFrequency>{};
  drugFrequencyColumnDefinition: GridColumns[] = [];
  dialogResult: string;
  name: string;
  actionType = '';
  confirmationResult: string;
  confirmationSubscription: Subscription;
  operation = '';
  showModal = false;
  constructor(private drugFrequencyService: DrugFrequencyService, private confirmDialogService: ConfirmDialogService) {}

  ngOnInit(): void {
    this.drugFrequencyService.getGridSettings().subscribe(columnConfigs => {
      this.drugFrequencyColumnDefinition = columnConfigs;
    });
    this.loadAllDrugFrequency().subscribe();
  }

  onGridDrugFrequencyRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.operation = PrescriptionManagementConstants.module.drugFrequency;
    this.actionType = selectedRow.action;
    this.editDrugFrequency = selectedRow.data as DrugFrequency;
    if (selectedRow.action === PrescriptionManagementConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PrescriptionManagementConstants.message.confirmation.drugFrequencyDeleteHeader,
          PrescriptionManagementConstants.message.confirmation.drugFrequencyMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.drugFrequencyService.delete(this.editDrugFrequency.frequencyId)),
          concatMap(() => this.loadAllDrugFrequency())
        )
        .subscribe();
      return;
    }
    this.openDrugFrequencyDialog(false);
  }

  onModalClose($event) {
    this.showModal = false;
  }
  openDrugFrequencyDialog(isNew): void {
    this.showModal = false;
    if (isNew) {
      this.editDrugFrequency = <DrugFrequency>{};
    }
    this.showModal = true;
  }

  private loadAllDrugFrequency() {
    this.allDrugFrequency = [];
    return this.drugFrequencyService.getAll().pipe(
      map(response => {
        this.allDrugFrequency = response;
      })
    );
  }
}
