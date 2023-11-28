import { Component, OnInit, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { DrugFrequency } from 'app-hpms/app-admin/prescription-management/model/drug-frequency.model';
import { DrugFrequencyService } from 'app-hpms/app-admin/prescription-management/services/drug-frequency.service';

@Component({
  selector: 'hpms-drug-frequency',
  templateUrl: './drug-frequency.component.html',
  styleUrls: ['./drug-frequency.component.scss']
})
export class DrugFrequencyComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: DrugFrequency = <DrugFrequency>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private drugFrequencyService: DrugFrequencyService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.drugFrequency);
  }
  ngOnInit() {
    this.createForm();
    if (this.data !== undefined && this.data.frequencyId > 0) {
      this.editDataForm();
    }
  }
  editDataForm() {
    this.formGroup.controls['frequency'].setValue(this.data.frequency ? this.data.frequency : '');
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDrugFrequencyForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: DrugFrequency) {
    if (this.data && this.data.frequencyId > 0) {
      data.frequencyId = this.data.frequencyId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.drugFrequencyService.save(data).subscribe(() => {
      if (data.frequencyId === 0) {
        this.data = <DrugFrequency>{};
        this.createForm();
      }
    });
  }
}
