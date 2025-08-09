import { Component, OnInit } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { Disease } from './disease/Disease';
import { Subscription } from 'rxjs';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { AdminDashboardService } from '../services/admin-dashboard.service';
import { concatMap, filter, map } from 'rxjs/operators';
import { PrescriptionManagementConstants } from '../../app-billing/constants/prescription-management.constant';

@Component({
  selector: 'hpms-view-disease',
  templateUrl: './view-disease.component.html',
  styleUrls: ['./view-disease.component.scss']
})
export class ViewDiseaseComponent implements OnInit {
  allDisease: Disease[] = [];
  editDisease: Disease = <Disease>{};
  diseaseColumnDefinition: GridColumns[] = [];
  dialogResult: string;
  name: string;
  actionType = '';
  confirmationResult: string;
  confirmationSubscription: Subscription;
  operation = '';
  showModal = false;
  constructor(private adminDashboardService: AdminDashboardService, private confirmDialogService: ConfirmDialogService) {}

  ngOnInit(): void {
    this.adminDashboardService.getGridSettings().subscribe(columnConfigs => {
      this.diseaseColumnDefinition = columnConfigs[0].viewDiseases.columnConfig;
    });
    this.loadAllDisease().subscribe();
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
  onModalClose($event) {
    this.showModal = false;
    this.loadAllDisease().subscribe();
  }
  openDiseaseDialog(isNew): void {
    if (isNew) {
      this.editDisease = <Disease>{};
    }
    this.showModal = true;
  }
  private loadAllDisease() {
    this.allDisease = [];
    return this.adminDashboardService.getDiseases().pipe(
      map(response => {
        this.allDisease = response;
      })
    );
  }
}
