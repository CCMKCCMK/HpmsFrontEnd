import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { HospitalReportDesignerDetails } from 'app-hpms/app-reports-designer/models/hospital-report-designer-details.model';
import { UntypedFormGroup } from '@angular/forms';
import { HospitalReportDesignerDetailsService } from 'app-hpms/app-reports-designer/services/hospital-report-designer-details.service';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { ReportDesignerConstant } from 'app-hpms/app-reports-designer/constants/report-designer-constants';
import { HospitalReportDesignerMaster } from 'app-hpms/app-reports-designer/models/hospital-report-designer-master.model';
import { ReportPrinterService } from 'app-hpms/app-reports-designer/services/report-printer.service';
import { GridAction, RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-hospital-report-designer-details',
  templateUrl: './hospital-report-designer-details.component.html',
  styleUrls: ['./hospital-report-designer-details.component.scss']
})
export class HospitalReportDesignerDetailsComponent implements OnInit {
  editData: HospitalReportDesignerDetails = <HospitalReportDesignerDetails>{};
  formSubmission = { data: {} };
  isActive: boolean;
  formGroup: UntypedFormGroup;
  formBuilderOptions = ReportDesignerConstant.disableToolBar;
  openMasterReport = false;
  _modelId = '';
  private _form: Object = { components: [] };
  private _isViewForm = false;
  constructor(
    private hospitalReportDesignerDetailsService: HospitalReportDesignerDetailsService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private reportPrinterService: ReportPrinterService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.reportDesignerDetails);
  }

  ngOnInit() {
    this.newReportFormFields();
  }
  selectedRowClick($event) {
    const actionType = $event.action;
    this._isViewForm = false;
    this.editData = $event.data as HospitalReportDesignerDetails;
    if (!this.editData) {
      return;
    }
    this._form = undefined;
    if (actionType === GridAction.edit) {
      this.setEditFormData();
      setTimeout(() => {
        this.setDynamicFormValues();
      }, 500);
      this.onModalClose();
      return;
    }
    if (actionType === ContextMenuConstants.Ids.ViewHospitalReportDesignerDetails) {
      this._isViewForm = true;
      this.setDynamicFormData();
      this.setDynamicFormValues();
      this._modelId = 'viewReportModal';
      return;
    }
    this.reportPrinterService.generatAndPrintHospitalReport(this.editData);
  }
  newReportDesign() {
    this.openMasterReportList();
  }
  openExistingReport() {
    this._modelId = 'reportModal';
  }
  openMasterReportList(): void {
    this.openMasterReport = true;
  }
  reportChange($event) {
    this.editData = $event;
    this.newReportFormFields();
    this.renderMasterForm($event);
    this.openMasterReport = false;
  }
  onModalClose() {
    this._modelId = '';
  }
  get isViewForm() {
    return this._isViewForm;
  }
  get reportForm() {
    return this._form;
  }
  get modelId(): string {
    return this._modelId;
  }
  get hasData() {
    return (
      this._form && this._form[ReportDesignerConstant.formComponentKey] && this._form[ReportDesignerConstant.formComponentKey].length > 0
    );
  }
  onSubmit(reportDetailsFormData: HospitalReportDesignerDetails) {
    reportDetailsFormData.reportdetid = 0;
    if (this.editData && this.editData.reportdetid > 0) {
      reportDetailsFormData.reportdetid = this.editData.reportdetid;
    }
    if (!this.isValidComponent || !this.isValidForm(reportDetailsFormData)) {
      return;
    }
    const formContent = JSON.stringify(this._form[ReportDesignerConstant.formComponentKey]);
    reportDetailsFormData.reportContent = formContent;
    reportDetailsFormData.reportInputValue = this.formSubmission['data'] ? JSON.stringify(this.formSubmission['data']) : '';
    this.hospitalReportDesignerDetailsService.save(reportDetailsFormData).subscribe(() => {
      this.newReportFormFields();
    });
  }
  private isValidForm(reportDetailsFormData: HospitalReportDesignerDetails) {
    return reportDetailsFormData.title && reportDetailsFormData.contact && reportDetailsFormData.name;
  }
  private get isValidComponent() {
    return this._form[ReportDesignerConstant.formComponentKey] && this._form[ReportDesignerConstant.formComponentKey].length > 0;
  }
  private setEditFormData() {
    this.formGroup.controls['reportid'].setValue(this.editData.reportid ? this.editData.reportid : 0);
    this.formGroup.controls['reportdetid'].setValue(this.editData.reportdetid ? this.editData.reportdetid : 0);
    this.formGroup.controls['name'].setValue(this.editData.name ? this.editData.name : '');
    this.formGroup.controls['title'].setValue(this.editData.title ? this.editData.title : '');
    this.formGroup.controls['contact'].setValue(this.editData.contact ? this.editData.contact : '');
    this.formGroup.controls['email'].setValue(this.editData.email ? this.editData.email : '');
    this.setDynamicFormData();
  }
  private setDynamicFormData() {
    const reportInputValue = this.editData.reportInputValue ? JSON.parse(this.editData.reportInputValue) : {};
    this.formSubmission['data'] = reportInputValue;
  }
  private setDynamicFormValues() {
    const data = JSON.parse(this.editData.reportContent);
    this._form = { components: data };
  }
  private setReportId(reportid) {
    this.formGroup.controls['reportid'].setValue(reportid);
  }

  private renderMasterForm(masterFormData: HospitalReportDesignerMaster) {
    if (!masterFormData) {
      return;
    }
    this._form = undefined;
    this.setReportId(masterFormData.reportid);
    setTimeout(() => {
      this.setDynamicFormValues();
    }, 500);
  }
  private newReportFormFields() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalReportDetailsForm();
    this.formSubmission = { data: {} };
    this._form = { components: [] };
  }
}
