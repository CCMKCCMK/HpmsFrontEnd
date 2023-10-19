import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { MedicineMasterService } from '../services/medicine-master.service';
import { MedicineMaster } from '../model/medicine-master.model';

@Component({
  selector: 'hpms-medicine-entry',
  templateUrl: './medicine-entry.component.html',
  styleUrls: ['./medicine-entry.component.scss'],
  providers: [MedicineMasterService]
})
export class MedicineEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: MedicineMaster = <MedicineMaster>{};
  isenabled: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private medicineMasterService: MedicineMasterService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.purchaseOrder);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['medicinename'].setValue(this.data?.medicinename);
    this.formGroup.controls['comments'].setValue(this.data?.comments);
    this.formGroup.controls['isactive'].setValue(this.data?.isactive);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getMedicineMasterForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: MedicineMaster) {
    if (this.data && this.data.mid > 0) {
      data.mid = this.data.mid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.medicineMasterService.save(data).subscribe(() => {
      if (this.data?.mid > 0) {
        this.closeEdit.emit(true);
        return;
      }
      this.data = <MedicineMaster>{};
      this.createForm();
    });
  }
  private loadDefaults() {
    if (this.data && this.data.mid > 0) {
      this.editDataForm();
    }
  }
}
