import { Component, OnInit } from '@angular/core';
import { HospitalReportDesignerMaster } from 'app-hpms/app-reports-designer/models/hospital-report-designer-master.model';
import { HospitalReportDesignerMasterService } from 'app-hpms/app-reports-designer/services/hospital-report-designer-master.service';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { ReportDesignerConstant } from 'app-hpms/app-reports-designer/constants/report-designer-constants';
import { GridAction, RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-hospital-report-designer-master',
  templateUrl: './hospital-report-designer-master.component.html',
  styleUrls: ['./hospital-report-designer-master.component.scss']
})
export class HospitalReportDesignerMasterComponent implements OnInit {
  editData: HospitalReportDesignerMaster = <HospitalReportDesignerMaster>{};
  _form: Object = { components: [] };
  isActive: boolean;
  formGroup: UntypedFormGroup;
  displayModal = false;
  constructor(
    private hospitalReportDesignerMasterService: HospitalReportDesignerMasterService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.reportDesignerMaster);
  }

  ngOnInit() {
    this.newReportForm();
  }
  selectedRowClick($event) {
    const actionType = $event.action;
    this.editData = $event.data as HospitalReportDesignerMaster;
    if (!this.editData) {
      return;
    }
    this._form = undefined;
    if (actionType === GridAction.edit) {
      this.setEditFormData();
      setTimeout(() => {
        const data = JSON.parse(this.editData.reportContent);
        this._form = { components: data };
        this.onModalClose();
      }, 500);
    }
  }
  newReportDesign() {
    this.newReportForm();
    this._form = { components: [] };
  }
  openExistingReport() {
    this.displayModal = true;
  }
  onModalClose() {
    this.displayModal = false;
  }
  get masterForm() {
    return this._form;
  }
  onSubmit(masterFormData: HospitalReportDesignerMaster) {
    masterFormData.reportid = 0;
    if (this.editData && this.editData.reportid > 0) {
      masterFormData.reportid = this.editData.reportid;
    }
    if (!this.isValidComponent || !masterFormData.reportName || !masterFormData.reportDesription) {
      return;
    }
    const ignoreSubmitButton = this._form[ReportDesignerConstant.formComponentKey].filter(
      x => x.label && !(ReportDesignerConstant.ignoreTypes.indexOf(x.label.toString().toLowerCase()) > -1)
    );
    const formContent = JSON.stringify(ignoreSubmitButton);
    masterFormData.reportContent = formContent;
    this.hospitalReportDesignerMasterService.save(masterFormData).subscribe(() => {
      this.formGroup = this.hpmsFormBuilderService.getHospitalMasterForm();
      this._form = { components: [] };
    });
  }
  private get isValidComponent() {
    return this._form[ReportDesignerConstant.formComponentKey] && this._form[ReportDesignerConstant.formComponentKey].length > 0;
  }
  private setEditFormData() {
    this.formGroup.controls['reportName'].setValue(this.editData.reportName ? this.editData.reportName : '');
    this.formGroup.controls['reportDesription'].setValue(this.editData.reportDesription ? this.editData.reportDesription : '');
    this.isActive = this.editData.isActive ? this.editData.isActive : false;
    this.formGroup.controls['isActive'].setValue(this.isActive);
    this.formGroup.controls['reportid'].setValue(this.editData.reportid ? this.editData.reportid : 0);
  }
  private newReportForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalMasterForm();
  }
}
