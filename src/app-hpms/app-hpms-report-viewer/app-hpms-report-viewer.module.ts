import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportViewerHomeComponent } from './report-viewer-home/report-viewer-home.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { FormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppHpmsReportViewerRoutingModule } from './app-hpms-report-viewer.routing.module';

@NgModule({
  declarations: [ReportViewerHomeComponent],
  imports: [CommonModule, AppLayoutModule, FormsModule, CustomControlsModule, AppHpmsReportViewerRoutingModule]
})
export class AppHpmsReportViewerModule {}
