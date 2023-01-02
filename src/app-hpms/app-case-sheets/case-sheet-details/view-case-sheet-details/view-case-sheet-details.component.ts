import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientCaseSheetConstant } from 'app-hpms/app-case-sheets/constants/patient-case-sheet.constant';
import { PatientCaseSheetDetails } from 'app-hpms/app-case-sheets/models/patient-case-sheet-details.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { concatMap, filter } from 'rxjs/operators';
import { PatientCaseSheetDetailsService } from '../service/patient-case-sheet-details.service';

@Component({
  selector: 'hpms-view-case-sheet-details',
  templateUrl: './view-case-sheet-details.component.html',
  styleUrls: ['./view-case-sheet-details.component.scss'],
  providers: [PatientCaseSheetDetailsService]
})
export class ViewCaseSheetDetailsComponent extends BaseFields implements OnInit {
  @Input() set caseSheetId(value: number) {
    this._caseSheetId = value;
    if (this._caseSheetId && this._caseSheetId > 0) {
      this.loadGrid();
    }
  }
  allGridData: PatientCaseSheetDetails[] = [];
  displayModal = false;
  contextMenuItems = [];
  editData: PatientCaseSheetDetails = <PatientCaseSheetDetails>{};
  private _caseSheetId: number;
  constructor(
    private patientCaseSheetDetailsService: PatientCaseSheetDetailsService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private snackBarService: SnackBarService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.FileManager;
    this.defineGridConfig();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as PatientCaseSheetDetails;
    if (selectedRow.action === PatientCaseSheetConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PatientCaseSheetConstant.message.confirmation.caseSheeteDeleteHeader,
          PatientCaseSheetConstant.message.confirmation.caseSheetMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.patientCaseSheetDetailsService.delete(this.editData.csdid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.DownloadFile) {
      this.downloadFile();
      return;
    }
  }
  private downloadFile() {
    const fileCsvPaths = this.editData?.fileStorePath;
    if (!fileCsvPaths) {
      this.snackBarService.errorNotification('', PatientCaseSheetConstant.message.error.fileNotFound);
      return;
    }
    const splitPath = fileCsvPaths.split(',');
    if (splitPath?.length > 0) {
      splitPath.forEach(filePath => {
        if (filePath && filePath.length > 5) {
          this.patientCaseSheetDetailsService.download(filePath);
        }
      });
      return;
    }
    this.patientCaseSheetDetailsService.download(fileCsvPaths);
  }

  private defineGridConfig() {
    this.patientCaseSheetDetailsService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.patientCaseSheetDetailsService.getAll(this._caseSheetId).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
