import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RichTextReportTemplate } from '../model/rich-text-report-template.model';
import { TextEditorReportTemplateService } from '../services/text-editor-report-template.service';
import { TextEditorPrintingService } from '../services/text-editor-printing.service';

@Component({
  selector: 'hpms-text-editor-report-template',
  templateUrl: './text-editor-report-template.component.html',
  styleUrls: ['./text-editor-report-template.component.scss'],
  providers: [TextEditorReportTemplateService]
})
export class TextEditorReportTemplateComponent implements OnInit {
  formGroup: UntypedFormGroup;
  allTemplates: RichTextReportTemplate[] = [];
  isenabled: boolean;
  htmlString: string;
  selectedTemplate: RichTextReportTemplate = undefined;
  private _refreshReportTemplate: boolean = true;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private textEditorReportTemplateService: TextEditorReportTemplateService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private textEditorPrintingService: TextEditorPrintingService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.textEditorReport);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  newReportTemplate() {
    this._refreshReportTemplate = false;
    setTimeout(() => {
      this._refreshReportTemplate = true;
      this.createForm();
      this.selectedTemplate = undefined;
      this.htmlString = '';
    }, 500);
  }
  onHtmlOutput($event) {
    if ($event) {
      this.formGroup.controls['htmlstring'].setValue($event);
    }
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getRichTextReportTemplateForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedTemplateChange($event: RichTextReportTemplate) {
    if ($event && $event.rtid > 0) {
      this.selectedTemplate = $event;
      this.textEditorReportTemplateService.getHtmlStringById($event.rtid).subscribe(htmlString => {
        this.formGroup.controls['rtid'].setValue($event.rtid);
        this.formGroup.controls['templatename'].setValue($event.templatename);
        this.htmlString = htmlString;
        this.formGroup.controls['htmlstring'].setValue(this.htmlString);
      });
    }
  }
  deleteReportTemplate() {
    if (this.selectedTemplate) {
      this.textEditorReportTemplateService.delete(this.selectedTemplate?.rtid).subscribe(() => {
        this.allTemplates = this.allTemplates?.filter(x => x?.rtid !== this.selectedTemplate?.rtid);
        this.newReportTemplate();
      });
    }
  }
  onSubmit(data: RichTextReportTemplate) {
    if (!this.formGroup.valid) {
      return;
    }
    this.textEditorReportTemplateService.save(data).subscribe(templateId => {
      if (templateId > 0) {
        this.allTemplates.push({ rtid: templateId, htmlstring: this.htmlString, templatename: data?.templatename });
        this.newReportTemplate();
      }
    });
  }

  print() {
    const reportName = this.formGroup.controls['templatename']?.value;
    this.textEditorPrintingService.print(this.formGroup.controls['htmlstring']?.value, `${reportName}.pdf`);
    this.textEditorPrintingService.clearAfterPrint();
  }
  get hasSelectedTemplate(): boolean {
    return this.selectedTemplate?.rtid > 0;
  }
  get refreshedTemplates(): RichTextReportTemplate[] {
    return this.allTemplates;
  }
  get refreshReportTemplate(): boolean {
    return this._refreshReportTemplate;
  }
  get enableReportPrint() {
    return Boolean(this.formGroup?.controls['htmlstring']?.value);
  }
  private loadDefaults() {
    this.textEditorReportTemplateService.all().subscribe(data => {
      this.allTemplates = data;
    });
  }
}
