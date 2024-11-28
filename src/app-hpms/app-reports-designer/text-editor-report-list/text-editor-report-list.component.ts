import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { filter, concatMap } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { TextEditorReportService } from '../services/text-editor-report.service';
import { RichTextReport } from '../model/rich-text-report.model';
import { TextEditorReportConstants } from '../constants/text-editor-report.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { SearchRichTextReport } from 'app-hpms/constants/query-filter.constant';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-text-editor-report-list',
  templateUrl: './text-editor-report-list.component.html',
  styleUrls: ['./text-editor-report-list.component.scss'],
  providers: [TextEditorReportService]
})
export class TextEditorReportListComponent extends BaseFields implements OnInit {
  queryFilter: QueryFilterAttribute = QueryFilterAttribute.none;
  allGridData: RichTextReport[] = [];
  editData: RichTextReport = <RichTextReport>{};
  displayModal = false;
  constructor(
    private textEditorReportService: TextEditorReportService,
    private helperService: HelperService,
    private confirmDialogService: ConfirmDialogService
  ) {
    super();
  }

  ngOnInit() {
    this.loadDefaults();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as RichTextReport;
    if (selectedRow.action === TextEditorReportConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(TextEditorReportConstants.message.confirmation.deleteHeader, TextEditorReportConstants.message.confirmation.message)
        .pipe(
          filter(value => value),
          concatMap(() => this.textEditorReportService.delete(this.editData.rtid))
        )
        .subscribe(() => this.loadDefaults());
      return;
    }
    this.openDialog(false);
  }
  searchItems($event) {
    this.queryFilter = $event?.id as QueryFilterAttribute;
    this.filterValue = $event?.value;
    this.loadGrid();
  }

  openDialog(isNew): void {
    const id = isNew ? 0 : this.editData?.rtid;
    this.helperService.redirectToRouteWithParam([GlobalConstant.hpmsLayout + '/hpmsReportDesigner/textEditorReport', id]);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.loadGrid();
    }
  }
  private loadDefaults() {
    this.searchList = SearchRichTextReport;
    this.filterValue = '';
    this.textEditorReportService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.textEditorReportService.all(this.queryFilter, this.filterValue).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
