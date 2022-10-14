import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { HospitalBlockService } from '../services/hospital-block.service';

@Component({
  selector: 'hpms-edit-hospital-block',
  templateUrl: './edit-hospital-block.component.html',
  styleUrls: ['./edit-hospital-block.component.scss'],
  providers: [HospitalBlockService]
})
export class EditHospitalBlockComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: HospitalBlock = <HospitalBlock>{};
  @Input() set dataSource(value: HospitalBlock) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private hospitalBlockService: HospitalBlockService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.manageWard);
  }

  ngOnInit() {
    this.createForm();
    if (this.data?.blockid > 0) {
      this.editDataForm();
    }
  }

  editDataForm() {
    this.formGroup.controls['blockname'].setValue(this.data?.blockname);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalBlockForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: HospitalBlock) {
    if (this.data?.blockid > 0) {
      data.blockid = this.data.blockid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.hospitalBlockService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
}
