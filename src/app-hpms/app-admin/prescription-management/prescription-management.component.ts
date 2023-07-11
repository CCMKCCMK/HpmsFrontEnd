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
import { BillEntityType } from './bill-entity-type-config/model/billEntityType';
import { BillEntityTypeConfigService } from './bill-entity-type-config/service/bill-entity-type-config.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Component({
  selector: 'hpms-prescription-management',
  templateUrl: './prescription-management.component.html',
  styleUrls: ['./prescription-management.component.scss'],
  providers: [DrugDosageService, BillEntityTypeConfigService]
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
  allBillEntityType: BillEntityType[] = [];
  billEntityTypeColumnDefinition: GridColumns[] = [];
  editBillEntityType: BillEntityType = <BillEntityType>{};
  operation = '';
  modalId = '';
  constructor(
    private adminDashboardService: AdminDashboardService,
    private drugDosageService: DrugDosageService,
    private drugFrequencyService: DrugFrequencyService,
    private billEntityTypeConfigService: BillEntityTypeConfigService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  ngOnInit() {
    this.defineGridConfig();
    this.loadAllDisease().subscribe();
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

  openBillTypeEntityDialog(isNew): void {
    this.modalId = '';
    if (isNew) {
      this.editBillEntityType = <BillEntityType>{};
    }
    this.openModal('billEntity');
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
      case 'billEntity':
        this.loadAllBillTypeEntityConfig().subscribe();
        break;
    }
  }
  private loadAllDrugDosage() {
    this.allDrugDosageDetails = [];
    return this.drugDosageService.getAll().pipe(
      map(response => {
        this.allDrugDosageDetails = response;
      })
    );
  }
  private loadAllDrugFrequency() {
    this.allDrugFrequency = [];
    return this.drugFrequencyService.getAll().pipe(
      map(response => {
        this.allDrugFrequency = response;
      })
    );
  }
  private loadAllDisease() {
    this.allDisease = [];
    return this.adminDashboardService.getDiseases().pipe(
      map(response => {
        this.allDisease = response;
      })
    );
  }
  private loadAllBillTypeEntityConfig() {
    this.allBillEntityType = [];
    return this.billEntityTypeConfigService.getAll().pipe(
      map(response => {
        this.allBillEntityType = response;
      })
    );
  }
  private defineGridConfig() {
    forkJoin([
      this.drugDosageService.getGridSettings(),
      this.drugFrequencyService.getGridSettings(),
      this.adminDashboardService.getGridSettings(),
      this.billEntityTypeConfigService.getGridSettings()
    ]).subscribe(columnConfigs => {
      this.drugDosageColumnDefinition = columnConfigs[0];
      this.drugFrequencyColumnDefinition = columnConfigs[1];
      this.diseaseColumnDefinition = columnConfigs[2][0].viewDiseases.columnConfig;
      this.billEntityTypeColumnDefinition = columnConfigs[3];
    });
  }
  private openModal(modalId) {
    setTimeout(() => {
      this.modalId = modalId;
    }, 200);
  }
}
