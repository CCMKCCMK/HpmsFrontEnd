import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { PharmacyManagementService } from '../services/pharmacy-management.service';
import { UntypedFormGroup } from '@angular/forms';
import { PharmacyRegistration } from '../model/pharmacy-registration.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-register-pharmacy-detail',
  templateUrl: './register-pharmacy-detail.component.html',
  styleUrls: ['./register-pharmacy-detail.component.scss'],
  providers: [PharmacyManagementService]
})
export class RegisterPharmacyDetailComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: PharmacyRegistration = <PharmacyRegistration>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private pharmacyManagementService: PharmacyManagementService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.pharmacyDetail);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['name'].setValue(this.data.name ? this.data.name : '');
    this.formGroup.controls['address'].setValue(this.data.address ? this.data.address : '');
    this.formGroup.controls['phone'].setValue(this.data.phone ? this.data.phone : '');
    this.formGroup.controls['email'].setValue(this.data.email ? this.data.email : '');
    this.formGroup.controls['gST'].setValue(this.data?.gst);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPharmacyRegistrationForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PharmacyRegistration) {
    if (this.data !== undefined && this.data.pmcyId > 0) {
      data.pmcyId = this.data.pmcyId;
    }
    data.stateId = null;
    data.cityId = null;
    if (!this.formGroup.valid) {
      return;
    }
    this.pharmacyManagementService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data && this.data.pmcyId > 0) {
      this.editDataForm();
    }
  }
}
