import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { BillEntityType } from './model/billEntityType';
import { BillEntityTypeConfigService } from './service/bill-entity-type-config.service';

@Component({
  selector: 'hpms-bill-entity-type-config',
  templateUrl: './bill-entity-type-config.component.html',
  styleUrls: ['./bill-entity-type-config.component.scss']
})
export class BillEntityTypeConfigComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: BillEntityType = <BillEntityType>{};
  isDeleted = true;
  @Input() set dataSource(value: BillEntityType) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private billEntityTypeConfigService: BillEntityTypeConfigService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.billEntity);
  }

  ngOnInit() {
    this.createForm();
    if (this.data?.etid > 0) {
      this.editDataForm();
    }
  }
  editDataForm() {
    this.isDeleted = this.data.isdeleted ? this.data.isdeleted : false;
    this.formGroup.controls['entitytype'].setValue(this.data?.entitytype);
    this.formGroup.controls['charge'].setValue(this.data?.charge);
    this.formGroup.controls['sGstPercent'].setValue(this.data?.sGstPercent);
    this.formGroup.controls['cGstPercent'].setValue(this.data?.cGstPercent);
    this.formGroup.controls['isdeleted'].setValue(this.isDeleted);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getBillEntityTypeConfigForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: BillEntityType) {
    if (this.data?.etid > 0) {
      data.etid = this.data.etid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.billEntityTypeConfigService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
}
