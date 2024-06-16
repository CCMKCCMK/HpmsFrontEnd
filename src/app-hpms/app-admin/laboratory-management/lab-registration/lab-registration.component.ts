import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { LabManagementService } from '../services/laboratory-management.service';
import { UntypedFormGroup } from '@angular/forms';
import { LabRegistration } from '../model/lab-registration.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-lab-registration',
  templateUrl: './lab-registration.component.html',
  styleUrls: ['./lab-registration.component.scss'],
  providers: [LabManagementService]
})
export class LabRegistrationComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: LabRegistration = <LabRegistration>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private labManagementService: LabManagementService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.laboratoryDetail);
  }
  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['labName'].setValue(this.data.labName ? this.data.labName : '');
    this.formGroup.controls['labAddress'].setValue(this.data.labAddress ? this.data.labAddress : '');
    this.formGroup.controls['phone'].setValue(this.data.phone ? this.data.phone : '');
    this.formGroup.controls['email'].setValue(this.data.email ? this.data.email : '');
    this.formGroup.controls['gST'].setValue(this.data?.gST);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getLaboratoryRegistrationForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: LabRegistration) {
    if (this.data !== undefined && this.data.labId > 0) {
      data.labId = this.data.labId;
    }
    data.stateId = null;
    data.cityId = null;
    if (!this.formGroup.valid) {
      return;
    }
    this.labManagementService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data !== undefined && this.data.labId > 0) {
      this.editDataForm();
    }
  }
}
