import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormioModule } from 'angular-formio';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { HpmsReportsDesignerComponent } from './hpms-reports-designer/hpms-reports-designer.component';
import { AllhospitalReportDesignerMasterComponent } from './hpms-reports-designer/allhospital-report-designer-master/allhospital-report-designer-master.component';
import { HospitalReportDesignerMasterComponent } from './hpms-reports-designer/hospital-report-designer-master/hospital-report-designer-master.component';
import { HospitalReportDesignerDetailsComponent } from './hpms-reports-designer/hospital-report-designer-details/hospital-report-designer-details.component';
import { HospitalReportDesignerMasterBrowserComponent } from './hpms-reports-designer/hospital-report-designer-master-browser/hospital-report-designer-master-browser.component';
import { AllHospitalReportDesignerDetailsComponent } from './hpms-reports-designer/all-hospital-report-designer-details/all-hospital-report-designer-details.component';
import { HospitalReportDesignerViewComponent } from './hpms-reports-designer/hospital-report-designer-view/hospital-report-designer-view.component';
import { AppReportDesignerRoutingModule } from './app-report-designer.routing.module';
import { FormPdfExportComponent } from './hpms-reports-designer/form-pdf-export/form-pdf-export.component';
import { AngularFormioPdfModule } from 'angular-formio-pdf';
import { TranslateModule } from '@ngx-translate/core';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';
const modules = [
  CommonModule,
  AppLayoutModule,
  FormsModule,
  FormioModule,
  ReactiveFormsModule,
  AppRichTextEditorModule,
  AngularFormioPdfModule,
  CustomControlsModule,
  AppReportDesignerRoutingModule,
  TranslateModule,
  AppJqUiWidgetsModule
];
const components = [
  HpmsReportsDesignerComponent,
  AllhospitalReportDesignerMasterComponent,
  AllHospitalReportDesignerDetailsComponent,
  HospitalReportDesignerMasterComponent,
  HospitalReportDesignerDetailsComponent,
  HospitalReportDesignerMasterBrowserComponent,
  HospitalReportDesignerViewComponent,
  FormPdfExportComponent
];
@NgModule({
  declarations: components,
  imports: modules
})
export class AppReportDesignerModule {}
