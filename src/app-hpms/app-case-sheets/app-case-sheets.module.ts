import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewCaseSheetsComponent } from './view-case-sheets/view-case-sheets.component';
import { CaseSheetEntryComponent } from './case-sheet-entry/case-sheet-entry.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppCaseSheetsRoutingModule } from './app-case-sheets-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { CaseSheetDetailsComponent } from './case-sheet-details/case-sheet-details.component';
import { ViewCaseSheetDetailsComponent } from './case-sheet-details/view-case-sheet-details/view-case-sheet-details.component';
import { CaseSheetMultipleEntryComponent } from './case-sheet-multiple-entry/case-sheet-multiple-entry.component';
import { CaseSheetUploadComponent } from './case-sheet-upload/case-sheet-upload.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
const modules = [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, AppCaseSheetsRoutingModule, AppRichTextEditorModule];
const components = [
  ViewCaseSheetsComponent,
  CaseSheetEntryComponent,
  CaseSheetDetailsComponent,
  ViewCaseSheetDetailsComponent,
  CaseSheetMultipleEntryComponent,
  CaseSheetUploadComponent
];
@NgModule({
  declarations: components,
  exports: components,
  imports: modules
})
export class AppCaseSheetsModule {}
