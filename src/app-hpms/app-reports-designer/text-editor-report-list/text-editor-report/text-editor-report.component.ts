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
import { SnackBarService } from '@shared/services/snack.bar.service';

export interface AiReportChatMessage {
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
  step?: string;
}

export interface CollectedReportFindings {
  reportType?: string;
  organ1Readings?: string; // Liver & Gallbladder
  organ2Readings?: string; // Kidneys & Spleen
  organ3Readings?: string; // Bladder & Pelvic
  impression?: string;
}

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

  // Conversational AI Report Generator State
  showAiReportChat = true;
  chatMessages: AiReportChatMessage[] = [];
  chatInputText = '';
  isAiTyping = false;
  aiInterviewStep: 'idle' | 'organ1' | 'organ2' | 'organ3' | 'impression' | 'complete' = 'idle';
  collectedFindings: CollectedReportFindings = {};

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
    private helperService: HelperService,
    private snackBarService: SnackBarService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.textEditorReport);
  }

  ngOnInit() {
    this.fromRoute = false;
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    this.createForm();
    this.loadDefaults();
    this.initAiChat();
    this.textEditorReportService.get(id).subscribe(data => {
      this.data = data;
      if (id > 0) {
        this.fromRoute = true;
        this.editDataForm();
      }
    });
  }

  // --- Conversational AI Report Interview ---
  private initAiChat() {
    this.chatMessages = [
      {
        sender: 'ai',
        text: 'Hello Doctor! I am your Conversational AI Report Assistant. Click a report preset below or type a command like "Generate Ultrasound Abdomen report" to begin step-by-step clinical questioning.',
        timestamp: new Date()
      }
    ];
  }

  toggleAiReportChat() {
    this.showAiReportChat = !this.showAiReportChat;
  }

  startReportInterview(reportType: string) {
    this.collectedFindings = { reportType };
    this.aiInterviewStep = 'organ1';
    this.formGroup.controls['reportname'].setValue(reportType);

    this.chatMessages.push({
      sender: 'user',
      text: `Generate ${reportType}`,
      timestamp: new Date()
    });

    this.isAiTyping = true;
    setTimeout(() => {
      this.isAiTyping = false;
      this.chatMessages.push({
        sender: 'ai',
        text: `Starting ${reportType} Generation.\nStep 1 of 4: Please specify the Liver & Gallbladder findings/readings.`,
        timestamp: new Date(),
        step: 'Step 1: Liver & Gallbladder'
      });
    }, 500);
  }

  sendAiChatMessage(textInput?: string) {
    const text = textInput || this.chatInputText;
    if (!text || !text.trim()) return;

    this.chatMessages.push({
      sender: 'user',
      text: text.trim(),
      timestamp: new Date()
    });
    this.chatInputText = '';

    this.isAiTyping = true;
    setTimeout(() => {
      this.processInterviewStep(text.trim());
      this.isAiTyping = false;
    }, 600);
  }

  private processInterviewStep(userText: string) {
    const textLower = userText.toLowerCase();

    if (this.aiInterviewStep === 'idle') {
      let reportName = 'Ultrasound Abdomen Report';
      if (textLower.includes('chest') || textLower.includes('x-ray') || textLower.includes('xray')) {
        reportName = 'Chest X-Ray Diagnostic Report';
      } else if (textLower.includes('echo') || textLower.includes('cardio')) {
        reportName = 'Echocardiogram (ECHO) Report';
      } else if (textLower.includes('mri') || textLower.includes('brain')) {
        reportName = 'MRI Brain Scan Report';
      }
      this.startReportInterview(reportName);
      return;
    }

    if (this.aiInterviewStep === 'organ1') {
      this.collectedFindings.organ1Readings = userText;
      this.aiInterviewStep = 'organ2';
      this.chatMessages.push({
        sender: 'ai',
        text: `Recorded Liver & Gallbladder findings.\nStep 2 of 4: Please specify the Kidneys, Pancreas & Spleen readings/findings.`,
        timestamp: new Date(),
        step: 'Step 2: Kidneys, Pancreas & Spleen'
      });
      return;
    }

    if (this.aiInterviewStep === 'organ2') {
      this.collectedFindings.organ2Readings = userText;
      this.aiInterviewStep = 'organ3';
      this.chatMessages.push({
        sender: 'ai',
        text: `Recorded Kidneys & Spleen findings.\nStep 3 of 4: Please specify the Urinary Bladder & Pelvic organ findings.`,
        timestamp: new Date(),
        step: 'Step 3: Urinary Bladder & Pelvis'
      });
      return;
    }

    if (this.aiInterviewStep === 'organ3') {
      this.collectedFindings.organ3Readings = userText;
      this.aiInterviewStep = 'impression';
      this.chatMessages.push({
        sender: 'ai',
        text: `Recorded Bladder & Pelvis findings.\nFinal Step 4 of 4: Please specify the overall Clinical Impression / Conclusion.`,
        timestamp: new Date(),
        step: 'Step 4: Clinical Impression'
      });
      return;
    }

    if (this.aiInterviewStep === 'impression') {
      this.collectedFindings.impression = userText;
      this.aiInterviewStep = 'complete';
      this.chatMessages.push({
        sender: 'ai',
        text: `All findings successfully collected! Compiling your structured report now...`,
        timestamp: new Date(),
        step: 'Completed'
      });
      this.compileAndInjectHtmlReport();
      return;
    }

    if (this.aiInterviewStep === 'complete') {
      this.chatMessages.push({
        sender: 'ai',
        text: `Report compiled! You can review or edit the report in the editor below, print as PDF, or click 'Download Word (.docx)'. Click a preset to generate another report.`,
        timestamp: new Date()
      });
    }
  }

  private compileAndInjectHtmlReport() {
    const reportTitle = this.collectedFindings.reportType || 'ULTRASOUND ABDOMEN REPORT';
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const contactStr = this.formGroup.controls['contact']?.value || 'N/A';

    const compiledHtml = `
<div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 800px; margin: 0 auto; padding: 20px; border: 1px solid #cbd5e1; border-radius: 8px; background: #ffffff;">
  <div style="background-color: #0f4c81; color: white; padding: 15px; border-radius: 6px; text-align: center; margin-bottom: 20px;">
    <h2 style="margin: 0; font-size: 20px; text-transform: uppercase;">${reportTitle}</h2>
    <p style="margin: 4px 0 0 0; font-size: 13px; opacity: 0.9;">HPMS Medical Diagnostic & Radiology Center</p>
  </div>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; background: #f8fafc; border: 1px solid #e2e8f0;">
    <tr>
      <td style="padding: 10px; border: 1px solid #e2e8f0; font-size: 13px;"><strong>Document Title:</strong> ${reportTitle}</td>
      <td style="padding: 10px; border: 1px solid #e2e8f0; font-size: 13px;"><strong>Date of Exam:</strong> ${dateStr}</td>
    </tr>
    <tr>
      <td style="padding: 10px; border: 1px solid #e2e8f0; font-size: 13px;"><strong>Patient Contact:</strong> ${contactStr}</td>
      <td style="padding: 10px; border: 1px solid #e2e8f0; font-size: 13px;"><strong>Status:</strong> Final Verified Report</td>
    </tr>
  </table>

  <h3 style="color: #0f4c81; border-bottom: 2px solid #0f4c81; padding-bottom: 6px; font-size: 16px; margin-bottom: 12px;">ORGAN SYSTEM FINDINGS & READINGS</h3>
  
  <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
    <thead>
      <tr style="background-color: #f1f5f9; color: #0f4c81;">
        <th style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px; text-align: left; width: 30%;">Organ System</th>
        <th style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px; text-align: left;">Clinical Observations & Measurements</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px; background: #fafafa;"><strong>Liver & Gallbladder</strong></td>
        <td style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px;">${this.collectedFindings.organ1Readings || 'Normal size, shape, and echotexture. No focal lesion.'}</td>
      </tr>
      <tr>
        <td style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px; background: #fafafa;"><strong>Kidneys, Pancreas & Spleen</strong></td>
        <td style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px;">${this.collectedFindings.organ2Readings || 'Both kidneys normal size. No calculus or hydronephrosis. Spleen normal.'}</td>
      </tr>
      <tr>
        <td style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px; background: #fafafa;"><strong>Urinary Bladder & Pelvis</strong></td>
        <td style="border: 1px solid #cbd5e1; padding: 10px; font-size: 13px;">${this.collectedFindings.organ3Readings || 'Well-filled urinary bladder with smooth walls. No luminal mass.'}</td>
      </tr>
    </tbody>
  </table>

  <div style="background-color: #eff6ff; border-left: 4px solid #0072a3; padding: 15px; border-radius: 4px; margin-top: 20px;">
    <h3 style="margin: 0 0 6px 0; color: #0072a3; font-size: 15px;">CLINICAL IMPRESSION / CONCLUSION</h3>
    <p style="margin: 0; font-size: 14px; font-weight: bold; color: #1e3a8a;">
      ${this.collectedFindings.impression || 'Normal ultrasound study of whole abdomen. No significant organomegaly or focal lesion identified.'}
    </p>
  </div>
</div>`;

    this.displayEditor = true;
    setTimeout(() => {
      this.htmlString = compiledHtml;
      this.formGroup.controls['htmlstring'].setValue(compiledHtml);
      this.snackBarService.successNotification('AI Report Generated', `${reportTitle} successfully compiled and loaded into Rich Text Editor!`);
    }, 400);
  }

  downloadWordReport() {
    const reportName = this.formGroup.controls['reportname']?.value || 'Medical_Report';
    const htmlContent = this.formGroup.controls['htmlstring']?.value || this.htmlString;
    this.textEditorPrintingService.downloadWord(htmlContent, `${reportName}.docx`);
    this.snackBarService.successNotification('Word Export', `Downloading ${reportName}.docx...`);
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
