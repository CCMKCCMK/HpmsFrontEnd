import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { LabManagementService } from './services/laboratory-management.service';
import { LabRegistration } from './model/lab-registration.model';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { concatMap, filter, map } from 'rxjs/operators';
import { LaboratoryManagementConstant } from './constants/laboratory-management.constant';
import { Extension } from '@shared/extensions/extension';
@Component({
  selector: 'hpms-laboratory-management',
  templateUrl: './laboratory-management.component.html',
  styleUrls: ['./laboratory-management.component.scss'],
  providers: [LabManagementService]
})
export class LaboratoryManagementComponent extends BaseFields implements OnInit {
  allGridData: LabRegistration[] = [];
  editData: LabRegistration = <LabRegistration>{};
  displayModal = false;
  constructor(private labManagementService: LabManagementService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadAllLabDetails();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as LabRegistration;
    if (selectedRow.action === LaboratoryManagementConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          LaboratoryManagementConstant.message.confirmation.labDetailsDeleteHeader,
          LaboratoryManagementConstant.message.confirmation.labDetailsMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.labManagementService.delete(this.editData.labId))
        )
        .subscribe(() => this.loadAllLabDetails());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.labManagementService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadAllLabDetails() {
    this.labManagementService
      .getAll()
      .pipe(
        map(res => {
          this.allGridData = Extension.isValidObject(res) ? res : undefined;
        })
      )
      .subscribe();
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <LabRegistration>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadAllLabDetails();
    }
  }
}
