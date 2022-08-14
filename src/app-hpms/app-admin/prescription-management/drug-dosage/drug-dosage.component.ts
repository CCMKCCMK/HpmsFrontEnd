import { Component, OnInit, Input } from '@angular/core';
import { DrugDosageService } from '../services/drug-dosage.service';
import { UntypedFormGroup } from '@angular/forms';
import { DrugDosage } from '../model/drug-dosage.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-drug-dosage',
  templateUrl: './drug-dosage.component.html',
  styleUrls: ['./drug-dosage.component.scss'],
  providers: [DrugDosageService]
})
export class DrugDosageComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: DrugDosage = <DrugDosage>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private drugFrequencyService: DrugDosageService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.prescriptionManagement);
  }

  ngOnInit() {
    this.createForm();
    if (this.data !== undefined && this.data.dosageId > 0) {
      this.editDataForm();
    }
  }
  editDataForm() {
    this.formGroup.controls['dosagePower'].setValue(this.data.dosagePower ? this.data.dosagePower : '');
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDosageForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: DrugDosage) {
    if (this.data && this.data.dosageId > 0) {
      data.dosageId = this.data.dosageId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.drugFrequencyService.save(data).subscribe(() => {
      if (data.dosageId === 0) {
        this.data = <DrugDosage>{};
        this.createForm();
      }
    });
  }
}
