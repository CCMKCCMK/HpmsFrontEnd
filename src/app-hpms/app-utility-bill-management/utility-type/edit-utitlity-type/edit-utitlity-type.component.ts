import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { UtilityServiceMaster } from 'app-hpms/app-utility-bill-management/model/utility-service-master';
import { UtilityMasterService } from 'app-hpms/app-utility-bill-management/services/utility-master.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-edit-utitlity-type',
  templateUrl: './edit-utitlity-type.component.html',
  styleUrls: ['./edit-utitlity-type.component.scss']
})
export class EditUtitlityTypeComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: UtilityServiceMaster = <UtilityServiceMaster>{};
  isenabled: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private utilityMasterService: UtilityMasterService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    // this.routeAccessPermissionService.setRouteAccess(RoutePaths.configSettings);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['serviceType'].setValue(this.data?.serviceType);
    this.formGroup.controls['serviceDescription'].setValue(this.data?.serviceDescription);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getUtilityMasterForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: UtilityServiceMaster) {
    if (this.data?.id > 0) {
      data.id = this.data?.id;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.utilityMasterService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
}
