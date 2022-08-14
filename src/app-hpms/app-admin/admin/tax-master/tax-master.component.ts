import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { TaxMaster } from './model/tax-master.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { TaxMasterService } from './service/tax-master.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-tax-master',
  templateUrl: './tax-master.component.html',
  styleUrls: ['./tax-master.component.scss'],
  providers: [TaxMasterService]
})
export class TaxMasterComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: TaxMaster = <TaxMaster>{};
  isActive = true;
  @Input() set dataSource(value: TaxMaster) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private taxMasterService: TaxMasterService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.adminHome);
  }

  ngOnInit() {
    this.createForm();
    if (this.data !== undefined && this.data.taxId > 0) {
      this.editDataForm();
    }
  }
  editDataForm() {
    this.isActive = this.data.isActive ? this.data.isActive : false;
    this.formGroup.controls['taxName'].setValue(this.data.taxName ? this.data.taxName : '');
    this.formGroup.controls['taxDescription'].setValue(this.data.taxDescription ? this.data.taxDescription : '');
    this.formGroup.controls['percentage'].setValue(this.data.percentage ? this.data.percentage : '');
    this.formGroup.controls['isActive'].setValue(this.isActive);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getTaxMasterForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: TaxMaster) {
    if (this.data && this.data.taxId > 0) {
      data.taxId = this.data.taxId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.taxMasterService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
}
