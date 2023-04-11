import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientBillEditComponent } from './patient-bill-edit/patient-bill-edit.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { PatientBillReportComponent } from './patient-bill-report/patient-bill-report.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';

const modules = [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, TranslateModule, AppRichTextEditorModule];
const declarations = [PatientBillEditComponent, PatientBillReportComponent];
@NgModule({
  declarations: declarations,
  imports: modules,
  exports: declarations
})
export class AppPatientBillModule {}
