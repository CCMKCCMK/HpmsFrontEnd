import { Component, OnInit } from '@angular/core';
import { Subscription, forkJoin } from 'rxjs';
import { DrugDosage } from './model/drug-dosage.model';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { DrugFrequency } from './model/drug-frequency.model';
import { Disease } from './disease/Disease';
import { AdminDashboardService } from '../services/admin-dashboard.service';
import { DrugDosageService } from './services/drug-dosage.service';
import { DrugFrequencyService } from './services/drug-frequency.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { PrescriptionManagementConstants } from './constants/prescription-management.constant';
import { concatMap, filter, first, map } from 'rxjs/operators';

@Component({
  selector: 'hpms-prescription-management',
  templateUrl: './prescription-management.component.html',
  styleUrls: ['./prescription-management.component.scss'],
  providers: [DrugDosageService]
})
export class PrescriptionManagementComponent implements OnInit {
  dialogResult: string;
  name: string;
  actionType = '';
  confirmationResult: string;
  confirmationSubscription: Subscription;
  allDrugDosageDetails: DrugDosage[] = [];
  drugDosageColumnDefinition: GridColumns[] = [];
  editDrugDosage: DrugDosage = <DrugDosage>{};
  allDrugFrequency: DrugFrequency[] = [];
  editDrugFrequency: DrugFrequency = <DrugFrequency>{};
  drugFrequencyColumnDefinition: GridColumns[] = [];
  allDisease: Disease[] = [];
  editDisease: Disease = <Disease>{};
  diseaseColumnDefinition: GridColumns[] = [];
  operation = '';
  modalId = '';
  constructor(
    private adminDashboardService: AdminDashboardService,
    private drugDosageService: DrugDosageService,
    private drugFrequencyService: DrugFrequencyService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  ngOnInit() {
    this.defineGridConfig();
    this.loadDefaults();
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
  onGridDiseaseRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.operation = PrescriptionManagementConstants.module.disease;
    this.actionType = selectedRow.action;
    this.editDisease = selectedRow.data as Disease;
    if (selectedRow.action === PrescriptionManagementConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PrescriptionManagementConstants.message.confirmation.diseaseDeleteHeader,
          PrescriptionManagementConstants.message.confirmation.diseaseMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.adminDashboardService.deleteDisease(this.editDisease.diseaseId)),
          concatMap(() => this.loadAllDisease())
        )
        .subscribe();
      return;
    }
    this.editDisease.isEdit = true;
    this.openDiseaseDialog(false);
  }
  openDiseaseDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editDisease = <Disease>{};
    }
    this.openModal('disease');
  }
  openDrugDosageDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editDrugDosage = <DrugDosage>{};
    }
    this.openModal('drugDosase');
  }
  openDrugFrequencyDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editDrugFrequency = <DrugFrequency>{};
    }
    this.openModal('drugFrequency');
  }
  get diseaseData() {
    return this.editDisease;
  }
  get drugDosageData() {
    return this.editDrugDosage;
  }
  get drugFrequencyData() {
    return this.editDrugFrequency;
  }
  private loadDefaults() {
    this.allDisease = [];
    this.allDrugDosageDetails = [];
    this.allDrugFrequency = [];
    forkJoin([this.loadAllDisease(), this.loadAllDrugDosage(), this.loadAllDrugFrequency()]).subscribe();
  }
  onModalClose($event) {
    this.modalId = '';
    switch ($event?.id) {
      case 'disease':
        this.loadAllDisease().subscribe();
        break;
      case 'drugDosase':
        this.loadAllDrugDosage().subscribe();
        break;
      case 'drugFrequency':
        this.loadAllDrugFrequency().subscribe();
        break;
    }
  }
  private defineGridConfig() {
    forkJoin([
      this.drugDosageService.getGridSettings(),
      this.drugFrequencyService.getGridSettings(),
      this.adminDashboardService.getGridSettings()
    ]).subscribe(columnConfigs => {
      this.drugDosageColumnDefinition = columnConfigs[0];
      this.drugFrequencyColumnDefinition = columnConfigs[1];
      this.diseaseColumnDefinition = columnConfigs[2][0].viewDiseases.columnConfig;
    });
  }
  private loadAllDrugDosage() {
    return this.drugDosageService.getAll().pipe(
      map(response => {
        this.allDrugDosageDetails = response;
      })
    );
  }
  private loadAllDrugFrequency() {
    return this.drugFrequencyService.getAll().pipe(
      map(response => {
        this.allDrugFrequency = response;
      })
    );
  }
  private loadAllDisease() {
    return this.adminDashboardService.getDiseases().pipe(
      map(response => {
        this.allDisease = response;
      })
    );
  }
  private openModal(modalId) {
    setTimeout(() => {
      this.modalId = modalId;
    }, 200);
  }
}
