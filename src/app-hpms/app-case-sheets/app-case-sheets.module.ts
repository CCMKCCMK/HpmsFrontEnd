import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewCaseSheetsComponent } from './view-case-sheets/view-case-sheets.component';
import { CaseSheetEntryComponent } from './case-sheet-entry/case-sheet-entry.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppCaseSheetsRoutingModule } from './app-case-sheets-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';
import { CaseSheetDetailsComponent } from './case-sheet-details/case-sheet-details.component';
import { ViewCaseSheetDetailsComponent } from './case-sheet-details/view-case-sheet-details/view-case-sheet-details.component';
const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppCaseSheetsRoutingModule,
  TranslateModule,
  AppJqUiWidgetsModule
];
const components = [ViewCaseSheetsComponent, CaseSheetEntryComponent, CaseSheetDetailsComponent, ViewCaseSheetDetailsComponent];
@NgModule({
  declarations: components,
  exports: components,
  imports: modules
})
export class AppCaseSheetsModule {}
