import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportViewerHomeComponent } from './report-viewer-home/report-viewer-home.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppHpmsReportViewerRoutingModule } from './app-hpms-report-viewer.routing.module';
import { AppLaboratoryReportModule } from './app-laboratory-report/app-laboratory-report.module';
import { AppPatientReportModule } from './app-patient-report/app-patient-report.module';
import { AppPharmacyReportModule } from './app-pharmacy-report/app-pharmacy-report.module';
import { ClarityModule } from '@clr/angular';
import { TranslateModule } from '@ngx-translate/core';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';

@NgModule({
  declarations: [ReportViewerHomeComponent],
  imports: [
    CommonModule,
    AppLayoutModule,
    ReactiveFormsModule,
    FormsModule,
    ClarityModule,
    CustomControlsModule,
    AppHpmsReportViewerRoutingModule,
    AppLaboratoryReportModule,
    AppPatientReportModule,
    AppPharmacyReportModule,
    TranslateModule,
    AppRichTextEditorModule
  ]
})
export class AppHpmsReportViewerModule {}
