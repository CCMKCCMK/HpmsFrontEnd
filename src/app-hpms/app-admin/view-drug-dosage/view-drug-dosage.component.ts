import { Component, OnInit } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { DrugDosage } from '../prescription-management/model/drug-dosage.model';
import { Subscription } from 'rxjs';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DrugDosageService } from '../prescription-management/services/drug-dosage.service';
import { concatMap, filter, map } from 'rxjs/operators';
import { PrescriptionManagementConstants } from '../prescription-management/constants/prescription-management.constant';

@Component({
  selector: 'hpms-view-drug-dosage',
  templateUrl: './view-drug-dosage.component.html',
  styleUrls: ['./view-drug-dosage.component.scss']
})
export class ViewDrugDosageComponent implements OnInit {
  allDrugDosageDetails: DrugDosage[] = [];
  drugDosageColumnDefinition: GridColumns[] = [];
  editDrugDosage: DrugDosage = <DrugDosage>{};
  dialogResult: string;
  name: string;
  actionType = '';
  confirmationResult: string;
  confirmationSubscription: Subscription;
  operation = '';
  showModal = false;
  constructor(private drugDosageService: DrugDosageService, private confirmDialogService: ConfirmDialogService) {}

  ngOnInit(): void {
    this.drugDosageService.getGridSettings().subscribe(columnConfigs => {
      this.drugDosageColumnDefinition = columnConfigs;
    });
    this.loadAllDrugDosage().subscribe();
  }

  onGridDrugDosageRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.operation = PrescriptionManagementConstants.module.drugDosage;
    this.actionType = selectedRow.action;
    this.editDrugDosage = selectedRow.data as DrugDosage;
    if (selectedRow.action === PrescriptionManagementConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PrescriptionManagementConstants.message.confirmation.drugDosageDeleteHeader,
          PrescriptionManagementConstants.message.confirmation.drugDosageMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.drugDosageService.delete(this.editDrugDosage.dosageId)),
          concatMap(() => this.loadAllDrugDosage())
        )
        .subscribe();
      return;
    }
    this.openDrugDosageDialog(false);
  }
  openDrugDosageDialog(isNew): void {
    this.showModal = false;
    if (isNew) {
      this.editDrugDosage = <DrugDosage>{};
    }
    this.showModal = true;
  }
  onModalClose($event) {
    this.showModal = false;
  }
  private loadAllDrugDosage() {
    this.allDrugDosageDetails = [];
    return this.drugDosageService.getAll().pipe(
      map(response => {
        this.allDrugDosageDetails = response;
      })
    );
  }
}
