import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewCaseSheetsComponent } from './view-case-sheets/view-case-sheets.component';
import { CaseSheetEntryComponent } from './case-sheet-entry/case-sheet-entry.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AppCaseSheetsRoutingModule } from './app-case-sheets-routing.module';
const modules = [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, AppLayoutModule, AppCaseSheetsRoutingModule];
@NgModule({
  declarations: [ViewCaseSheetsComponent, CaseSheetEntryComponent],
  imports: modules
})
export class AppCaseSheetsModule {}
