import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { concatMap, filter } from 'rxjs/operators';
import { LicenseRegistrationConstant } from './constants/license-registration.constant';
import { HospitalLicense } from './models/hospital-license.model';
import { LicenseRegistrationService } from './services/license-registration.service';

@Component({
  selector: 'hpms-view-license-registrations',
  templateUrl: './view-license-registrations.component.html',
  styleUrls: ['./view-license-registrations.component.scss'],
  providers: [LicenseRegistrationService]
})
export class ViewLicenseRegistrationsComponent extends BaseFields implements OnInit {
  allGridData: HospitalLicense[] = [];
  editData: HospitalLicense = <HospitalLicense>{};
  displayModal = false;
  constructor(private licenseRegistrationService: LicenseRegistrationService, private confirmDialogService: ConfirmDialogService) {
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
    this.editData = selectedRow.data as HospitalLicense;
    if (selectedRow.action === LicenseRegistrationConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          LicenseRegistrationConstant.message.confirmation.licenseDeleteHeader,
          LicenseRegistrationConstant.message.confirmation.licenseMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.licenseRegistrationService.delete(this.editData.hpmlid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.licenseRegistrationService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.licenseRegistrationService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <HospitalLicense>{};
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
