import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { HpmsGridComponent } from './hpms-grid/hpms-grid.component';
import { AppSelectSearchComponent } from './app-select-search/app-select-search.component';
import { SlidingModalComponent } from './sliding-modal/sliding-modal.component';
import { FilterItemsComponent } from './filter-items/filter-items.component';
import { PrintItemComponent } from './print-item/print-item.component';
import { HpmsPdfViewerComponent } from './hpms-pdf-viewer/hpms-pdf-viewer.component';
import { ToastDefaults, SnotifyService, SnotifyModule } from 'ng-snotify';
import { ClarityModule } from '@clr/angular';
import { ConfirmationComponent } from './confirmation/confirmation.component';
import { HotTableModule } from '@handsontable/angular';
import { GridColumnFilterPipe } from 'reusables/custompipes/grid-column-filter.pipe';
import { SafePipe } from 'reusables/custompipes/safe.pipe';
import { TreeListComponent } from './tree-list/tree-list.component';
import { CameraFileUploadComponent } from './camera-file-upload/camera-file-upload.component';
import { SignaturePadComponent } from './signature-pad/signature-pad.component';
import { CustomDatePickerComponent } from './custom-date-picker/custom-date-picker.component';
import { AccessControlDirective } from './custom-directives/access-control-directive';
import { OwlDateTimeIntl, OwlDateTimeModule, OwlNativeDateTimeModule } from '@danielmoncada/angular-datetime-picker';
import { DashboardWidgetCardComponent } from './dashboard-widget-card/dashboard-widget-card.component';
import { ExcelTableComponent } from './excel-table/excel-table.component';
import { OWL_DATE_TIME_LOCALE } from '@danielmoncada/angular-datetime-picker';
import { DashboardCardComponent } from './dashboard-card/dashboard-card.component';
export class DefaultIntl extends OwlDateTimeIntl {
  cancelBtnLabel: 'C';
  setBtnLabel: 'S';
  rangeFromLabel: 'F';
  rangeToLabel: 'T';
}
@NgModule({
  declarations: [
    HpmsGridComponent,
    AppSelectSearchComponent,
    SlidingModalComponent,
    FilterItemsComponent,
    PrintItemComponent,
    HpmsPdfViewerComponent,
    ConfirmationComponent,
    TreeListComponent,
    GridColumnFilterPipe,
    SafePipe,
    CameraFileUploadComponent,
    SignaturePadComponent,
    CustomDatePickerComponent,
    AccessControlDirective,
    DashboardWidgetCardComponent,
    DashboardCardComponent,
    ExcelTableComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    ClarityModule,
    SnotifyModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    HotTableModule
  ],
  providers: [
    { provide: 'SnotifyToastConfig', useValue: ToastDefaults },
    SnotifyService,
    { provide: OWL_DATE_TIME_LOCALE, useValue: 'en' }
  ],
  exports: [
    HpmsGridComponent,
    AppSelectSearchComponent,
    SlidingModalComponent,
    FilterItemsComponent,
    PrintItemComponent,
    HpmsPdfViewerComponent,
    ConfirmationComponent,
    TreeListComponent,
    SnotifyModule,
    ClarityModule,
    CameraFileUploadComponent,
    SignaturePadComponent,
    CustomDatePickerComponent,
    AccessControlDirective,
    DashboardWidgetCardComponent,
    DashboardCardComponent,
    ExcelTableComponent
  ]
})
export class CustomControlsModule {}
