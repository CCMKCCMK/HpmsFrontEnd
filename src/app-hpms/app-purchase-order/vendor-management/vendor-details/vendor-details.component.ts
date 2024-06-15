import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { VendorDetails } from '../model/vendor-details.model';
import { VendorManagementService } from '../services/vendor-management.service';

@Component({
  selector: 'hpms-vendor-details',
  templateUrl: './vendor-details.component.html',
  styleUrls: ['./vendor-details.component.scss'],
  providers: [VendorManagementService]
})
export class VendorDetailsComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: VendorDetails = <VendorDetails>{};
  isActive = true;
  @Input() set dataSource(value: VendorDetails) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private vendorManagementService: VendorManagementService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.vendorManagement);
  }

  ngOnInit() {
    this.createForm();
    if (this.data !== undefined && this.data.vendorid > 0) {
      this.editDataForm();
    }
  }
  editDataForm() {
    this.isActive = this.data.isactive ? this.data.isactive : false;
    this.formGroup.controls['vendorname'].setValue(this.data.vendorname ? this.data.vendorname : '');
    this.formGroup.controls['isactive'].setValue(this.isActive);
    this.formGroup.controls['vendorphone'].setValue(this.data.vendorphone ? this.data.vendorphone : '');
    this.formGroup.controls['vendoraddress'].setValue(this.data.vendoraddress ? this.data.vendoraddress : '');
    this.formGroup.controls['vendornotes'].setValue(this.data.vendornotes ? this.data.vendornotes : '');
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getVendorForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: VendorDetails) {
    if (this.data && this.data.vendorid > 0) {
      data.vendorid = this.data.vendorid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.vendorManagementService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
}
