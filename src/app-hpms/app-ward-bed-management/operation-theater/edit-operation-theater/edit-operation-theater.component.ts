import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { OperationTheater } from 'app-hpms/app-ward-bed-management/model/operation-theater.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { OperationTheaterService } from '../services/operation-theater.service';

@Component({
  selector: 'hpms-edit-operation-theater',
  templateUrl: './edit-operation-theater.component.html',
  styleUrls: ['./edit-operation-theater.component.scss'],
  providers: [OperationTheaterService]
})
export class EditOperationTheaterComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: OperationTheater = <OperationTheater>{};
  @Input() set dataSource(value: OperationTheater) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private operationTheaterService: OperationTheaterService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.operationTheater);
  }

  ngOnInit() {
    this.createForm();
    if (this.data?.optid > 0) {
      this.editDataForm();
    }
  }
  editDataForm() {
    this.formGroup.controls['theatername'].setValue(this.data?.theatername);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getOperationTheaterForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: OperationTheater) {
    if (this.data?.optid > 0) {
      data.optid = this.data.optid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.operationTheaterService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
}
