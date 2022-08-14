import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HospitalSupportedService } from '../services/hospital-supported-service';
import { SupportedService } from '../model/supported-service.model';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
@Component({
  selector: 'hpms-edit-supported-services',
  templateUrl: './edit-supported-services.component.html',
  styleUrls: ['./edit-supported-services.component.scss'],
  providers: [HospitalSupportedService]
})
export class EditSupportedServicesComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: SupportedService = <SupportedService>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private hospitalSupportedService: HospitalSupportedService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.hospitalDetail);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['servicename'].setValue(this.data?.servicename);
    this.formGroup.controls['fees'].setValue(this.data?.fees);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalSupportedServiceForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: SupportedService) {
    data.srid = this.data?.srid || 0;
    if (!this.formGroup.valid) {
      return;
    }
    this.hospitalSupportedService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.srid > 0) {
      this.editDataForm();
    }
  }
}
