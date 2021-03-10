import { Component, OnInit } from '@angular/core';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PharmacyRegistration } from './model/pharmacy-registration.model';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { PharmacyManagementService } from './services/pharmacy-management.service';
import { map, filter, concatMap } from 'rxjs/operators';
import { PharmacyManagementConstant } from './constants/pharmacy-management.constant';
import { Extension } from '@shared/extensions/extension';
@Component({
  selector: 'hpms-hospital-management',
  templateUrl: './pharmacy-management.component.html',
  styleUrls: ['./pharmacy-management.component.scss'],
  providers: [PharmacyManagementService]
})
export class PharmacyManagementComponent extends BaseFields implements OnInit {
  allGridData: PharmacyRegistration[] = [];
  editData: PharmacyRegistration = <PharmacyRegistration>{};
  displayModal = false;
  constructor(private pharmacyManagementService: PharmacyManagementService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadAllPharmacyDetails();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as PharmacyRegistration;
    if (selectedRow.action === PharmacyManagementConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PharmacyManagementConstant.message.confirmation.pharmacyDetailsDeleteHeader,
          PharmacyManagementConstant.message.confirmation.pharmacyDetailsMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.pharmacyManagementService.delete(this.editData.pmcyId))
        )
        .subscribe(() => this.loadAllPharmacyDetails());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.pharmacyManagementService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadAllPharmacyDetails() {
    this.pharmacyManagementService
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
      this.editData = <PharmacyRegistration>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadAllPharmacyDetails();
    }
  }
}
