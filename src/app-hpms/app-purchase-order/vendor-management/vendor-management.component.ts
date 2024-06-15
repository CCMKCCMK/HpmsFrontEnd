import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap, map } from 'rxjs/operators';
import { VendorManagementConstant } from './constants/vendor-management.constant';
import { VendorDetails } from './model/vendor-details.model';
import { VendorManagementService } from './services/vendor-management.service';

@Component({
  selector: 'hpms-vendor-management',
  templateUrl: './vendor-management.component.html',
  styleUrls: ['./vendor-management.component.scss'],
  providers: [VendorManagementService]
})
export class VendorManagementComponent extends BaseFields implements OnInit {
  allGridData: VendorDetails[] = [];
  editData: VendorDetails = <VendorDetails>{};
  displayModal = false;
  constructor(private vendorManagementService: VendorManagementService, private confirmDialogService: ConfirmDialogService) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadAllVendorDetails();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as VendorDetails;
    if (selectedRow.action === VendorManagementConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          VendorManagementConstant.message.confirmation.vendorDetailsDeleteHeader,
          VendorManagementConstant.message.confirmation.vendorDetailsMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.vendorManagementService.delete(this.editData.vendorid))
        )
        .subscribe(() => this.loadAllVendorDetails());
      return;
    }
    this.openDialog(false);
  }
  private defineGridConfig() {
    this.vendorManagementService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadAllVendorDetails() {
    this.vendorManagementService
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
      this.editData = <VendorDetails>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadAllVendorDetails();
    }
  }
}
