import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextEditorReportTemplateComponent } from './text-editor-report-template/text-editor-report-template.component';
import { TextEditorReportHomeComponent } from './text-editor-report-home/text-editor-report-home.component';
import { AppTextEditorReportRoutingModule } from './app-text-editor-report-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { TextEditorReportComponent } from './text-editor-report-list/text-editor-report/text-editor-report.component';
import { TextEditorReportListComponent } from './text-editor-report-list/text-editor-report-list.component';
import { TranslateModule } from '@ngx-translate/core';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppRichTextEditorModule,
  AppTextEditorReportRoutingModule,
  TranslateModule
];

@NgModule({
  declarations: [
    TextEditorReportTemplateComponent,
    TextEditorReportHomeComponent,
    TextEditorReportListComponent,
    TextEditorReportComponent
  ],
  imports: modules
})
export class AppTextEditorReportModule {}
