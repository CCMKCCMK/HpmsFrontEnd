import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { jqxDropDownListModule } from 'jqwidgets-ng/jqxdropdownlist';
import { jqxDataTableModule } from 'jqwidgets-ng/jqxdatatable';
import { jqxEditorModule } from 'jqwidgets-ng/jqxeditor';
import { jqxDockingModule } from 'jqwidgets-ng/jqxdocking';
import { jqxCalendarModule } from 'jqwidgets-ng/jqxcalendar';
import { jqxTabsModule } from 'jqwidgets-ng/jqxtabs';
import { jqxListBoxModule } from 'jqwidgets-ng/jqxlistbox';
import { jqxButtonModule } from 'jqwidgets-ng/jqxbuttons';
import { jqxSplitLayoutModule } from 'jqwidgets-ng/jqxsplitlayout';
import { jqxSplitterModule } from 'jqwidgets-ng/jqxsplitter';
import { jqxKanbanModule } from 'jqwidgets-ng/jqxkanban';
import { jqxSchedulerModule } from 'jqwidgets-ng/jqxscheduler';
import { jqxPanelModule } from 'jqwidgets-ng/jqxpanel';
import { jqxComboBoxModule } from 'jqwidgets-ng/jqxcombobox';
import { jqxWindowModule } from 'jqwidgets-ng/jqxwindow';
const jqUiModules = [
  jqxDropDownListModule,
  jqxDataTableModule,
  jqxEditorModule,
  jqxDockingModule,
  jqxCalendarModule,
  jqxTabsModule,
  jqxListBoxModule,
  jqxPanelModule,
  jqxButtonModule,
  jqxSplitLayoutModule,
  jqxSplitterModule,
  jqxKanbanModule,
  jqxSchedulerModule,
  jqxComboBoxModule,
  jqxWindowModule
];
@NgModule({
  imports: [FormsModule, jqUiModules],
  exports: [jqUiModules]
})
export class AppJqUiWidgetsModule {}
