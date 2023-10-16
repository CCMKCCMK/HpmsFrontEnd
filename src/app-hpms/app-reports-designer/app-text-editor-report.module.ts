import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { HpmsReportsDesignerComponent } from './hpms-reports-designer/hpms-reports-designer.component';
import { AppReportDesignerRoutingModule } from './app-text-editor.routing.module';
import { TextEditorReportHomeComponent } from './text-editor-report-home/text-editor-report-home.component';
import { TextEditorReportListComponent } from './text-editor-report-list/text-editor-report-list.component';
import { TextEditorReportComponent } from './text-editor-report-list/text-editor-report/text-editor-report.component';
import { TextEditorReportTemplateComponent } from './text-editor-report-template/text-editor-report-template.component';
const modules = [
  CommonModule,
  AppLayoutModule,
  FormsModule,
  ReactiveFormsModule,
  AppRichTextEditorModule,
  CustomControlsModule,
  AppReportDesignerRoutingModule,
  AppLayoutModule
];
const components = [
  HpmsReportsDesignerComponent,
  TextEditorReportTemplateComponent,
  TextEditorReportHomeComponent,
  TextEditorReportListComponent,
  TextEditorReportComponent
];
@NgModule({
  declarations: components,
  imports: modules
})
export class AppTextEditorReportModule {}
