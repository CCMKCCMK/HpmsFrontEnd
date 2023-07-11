import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Disease } from './Disease';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';

@Component({
  selector: 'hpms-disease',
  templateUrl: './disease.component.html',
  styleUrls: ['./disease.component.scss']
})
export class DiseaseComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: Disease = {} as Disease;
  @Input() set dataSource(value: Disease) {
    this.data = value;
    this.ngOnInit();
  }
  constructor(
    private formBuilder: UntypedFormBuilder,
    private adminDashboardService: AdminDashboardService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.prescriptionManagement);
  }

  ngOnInit() {
    this.createForm();
    if (this.data !== undefined && this.data.isEdit) {
      this.editDiseaseForm();
    }
  }
  editDiseaseForm() {
    this.formGroup.controls.diseaseName.setValue(this.data.diseaseName !== undefined ? this.data.diseaseName : '');
  }
  createForm() {
    this.formGroup = this.formBuilder.group({
      diseaseName: ['', [Validators.required]]
    });
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(disease: Disease) {
    if (this.data !== undefined && this.data.isEdit) {
      disease.isEdit = this.data.isEdit;
      disease.diseaseId = this.data.diseaseId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.adminDashboardService.saveDisease(disease).subscribe(() => {
      if (disease.diseaseId === 0) {
        this.data = {} as Disease;
        this.createForm();
      }
    });
  }
}
