import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { TextEditorReportService } from '../../services/text-editor-report.service';
import { TextEditorReportTemplateService } from '../../services/text-editor-report-template.service';
import { RichTextReport } from '../../model/rich-text-report.model';
import { RichTextReportTemplate } from '../../model/rich-text-report-template.model';
import { TextEditorPrintingService } from '../../services/text-editor-printing.service';
import { ActivatedRoute } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-text-editor-report',
  templateUrl: './text-editor-report.component.html',
  styleUrls: ['./text-editor-report.component.scss'],
  providers: [TextEditorReportService, TextEditorReportTemplateService]
})
export class TextEditorReportComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: RichTextReport = <RichTextReport>{};
  allTemplates: RichTextReportTemplate[] = [];
  isenabled: boolean;
  htmlString: string;
  private _usePatientSignature: boolean = false;
  private _useDoctorSignature: boolean = false;
  private _patientSignatureUrl = '';
  private _doctorSignatureUrl = '';
  private _displayEditor = false;
  private fromRoute: boolean = false;
  @Input() set dataSource(value: any) {
    this.fromRoute = false;
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private textEditorReportService: TextEditorReportService,
    private textEditorReportTemplateService: TextEditorReportTemplateService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private textEditorPrintingService: TextEditorPrintingService,
    private activatedRoute: ActivatedRoute,
    private helperService: HelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.textEditorReport);
  }

  ngOnInit() {
    this.fromRoute = false;
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    this.createForm();
    this.loadDefaults();
    this.textEditorReportService.get(id).subscribe(data => {
      this.data = data;
      if (id > 0) {
        this.fromRoute = true;
        this.editDataForm();
      }
    });
  }
  editDataForm() {
    this.displayEditor = true;
    this.formGroup.controls['reportname'].setValue(this.data?.reportname);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this._useDoctorSignature = Boolean(this.data?.doctorSignature);
    this._usePatientSignature = Boolean(this.data?.patientSignature);
    this._patientSignatureUrl = this.data?.patientSignature;
    this._doctorSignatureUrl = this.data?.doctorSignature;
    setTimeout(() => {
      this.htmlString = this.data?.htmlstring;
      this.formGroup.controls['htmlstring'].setValue(this.htmlString);
    }, 1000);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getRichTextReportForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedTemplateChange($event: RichTextReportTemplate) {
    this.displayEditor = false;
    if ($event && $event.rtid > 0) {
      this.textEditorReportTemplateService.getHtmlStringById($event.rtid).subscribe(htmlString => {
        this.displayEditor = true;
        setTimeout(() => {
          this.htmlString = htmlString;
          this.formGroup.controls['htmlstring'].setValue(this.htmlString);
        }, 300);
      });
    }
  }
  onHtmlOutput($event) {
    if ($event) {
      this.formGroup.controls['htmlstring'].setValue($event);
    }
  }
  onSubmit(data: RichTextReport) {
    if (this.data && this.data.rtid > 0) {
      data.rtid = this.data.rtid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    if (this._usePatientSignature && this._patientSignatureUrl) {
      data['patientSignature'] = this._patientSignatureUrl;
    }
    if (this._useDoctorSignature && this._doctorSignatureUrl) {
      data['doctorSignature'] = this._doctorSignatureUrl;
    }
    this.textEditorReportService.save(data).subscribe(() => {
      if (this.fromRoute) {
        this.helperService.redirectToRouteWithParam([GlobalConstant.hpmsLayout + '/hpmsReportDesigner/textEditorReport']);
        return;
      }
      if (data?.rtid > 0) {
        this.closeEdit.emit(true);
        return;
      }
      this.data = <RichTextReport>{};
      this.htmlString = '';
      this.createForm();
    });
  }

  get isEdit() {
    return this.data && this.data?.rtid > 0;
  }
  set usePatientSign(value) {
    this._usePatientSignature = value;
  }
  get usePatientSign() {
    return this._usePatientSignature;
  }
  set useDoctorSign(value) {
    this._useDoctorSignature = value;
  }
  get useDoctorSign() {
    return this._useDoctorSignature;
  }
  get displayEditor() {
    return this._displayEditor;
  }
  set displayEditor(value) {
    this._displayEditor = value;
  }
  print() {
    const reportName = this.formGroup.controls['reportname']?.value;
    this.textEditorPrintingService.print(this.formGroup.controls['htmlstring']?.value, `${reportName}.pdf`);
    this.textEditorPrintingService.clearAfterPrint();
  }
  get enableReportPrint() {
    return Boolean(this.formGroup?.controls['htmlstring']?.value);
  }
  get patientSignatureUrl(): string {
    return this._patientSignatureUrl;
  }
  get doctorSignatureUrl(): string {
    return this._doctorSignatureUrl;
  }
  onUsePatientSignature($event) {
    this._usePatientSignature = $event?.target?.checked;
  }
  onUseDoctorSignature($event) {
    this._useDoctorSignature = $event?.target?.checked;
  }
  onPatienSignatureClick($event) {
    this._patientSignatureUrl = $event;
  }
  onDoctorSignatureClick($event) {
    this._doctorSignatureUrl = $event;
  }
  private loadDefaults() {
    this.textEditorReportTemplateService.all().subscribe(data => {
      this.allTemplates = data;
    });
  }
}
