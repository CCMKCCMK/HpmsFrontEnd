import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { SnotifyService } from 'ng-snotify';
import { concatMap, filter } from 'rxjs/operators';
import { LicenseRegistrationConstant } from './constants/license-registration.constant';
import { HospitalLicense } from './models/hospital-license.model';
import { LicenseRegistrationService } from './services/license-registration.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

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
  contextMenuItems = [];
  constructor(
    private licenseRegistrationService: LicenseRegistrationService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.FileManager;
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
    if (selectedRow.action === ContextMenuConstants.Ids.DownloadFile) {
      this.downloadFile();
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew): void {
    const id = isNew ? 0 : this.editData?.hpmlid;
    this.helperService.redirectToRouteWithParam([GlobalConstant.hpmsLayout + '/hpmsInventory/licenseHome', id]);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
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
  private downloadFile() {
    if (!this.editData.scanimagepath) {
      this.snackBarService.errorNotification('', LicenseRegistrationConstant.message.error.fileNotFound);
      return;
    }
    this.licenseRegistrationService.download(this.editData.scanimagepath);
  }
}
