import { Component, OnInit } from '@angular/core';
import { CameraActions } from '@shared/custom-controls/camera-file-upload/model/camera-actions';
import { CameraManagerService } from '@shared/custom-controls/camera-file-upload/service/camera-manager.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { concatMap, filter } from 'rxjs/operators';
import { PatientCaseSheetConstant } from '../constants/patient-case-sheet.constant';
import { PatientCaseSheet } from '../models/patient-case-sheet.model';
import { PatientCaseSheetService } from '../services/patient-case-sheet.service';

@Component({
  selector: 'hpms-view-case-sheets',
  templateUrl: './view-case-sheets.component.html',
  styleUrls: ['./view-case-sheets.component.scss'],
  providers: [PatientCaseSheetService]
})
export class ViewCaseSheetsComponent extends BaseFields implements OnInit {
  allGridData: PatientCaseSheet[] = [];
  editData: PatientCaseSheet = <PatientCaseSheet>{};
  displayModal = false;
  contextMenuItems = [];
  constructor(
    private patientCaseSheetService: PatientCaseSheetService,
    private confirmDialogService: ConfirmDialogService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private snackBarService: SnackBarService,
    private cameraManagerService: CameraManagerService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.FileManager;
    this.defineGridConfig();
    this.loadGrid();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as PatientCaseSheet;
    if (selectedRow.action === PatientCaseSheetConstant.action.delete) {
      this.confirmDialogService
        .confirmDialog(
          PatientCaseSheetConstant.message.confirmation.caseSheeteDeleteHeader,
          PatientCaseSheetConstant.message.confirmation.caseSheetMessage
        )
        .pipe(
          filter(value => value),
          concatMap(() => this.patientCaseSheetService.delete(this.editData.csid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.DownloadFile) {
      this.downloadFile();
      return;
    }
    this.openDialog(false);
  }
  openDialog(isNew): void {
    this.displayModal = false;
    if (isNew) {
      this.editData = <PatientCaseSheet>{};
    }
    setTimeout(() => {
      this.displayModal = true;
    }, 300);
  }
  onModalClose($event) {
    if ($event) {
      this.cameraManagerService.invoke(CameraActions.Stop);
      this.displayModal = false;
      this.loadGrid();
    }
  }
  private downloadFile() {
    const fileCsvPaths = this.editData?.filestorepath;
    if (!fileCsvPaths) {
      this.snackBarService.errorNotification('', PatientCaseSheetConstant.message.error.fileNotFound);
      return;
    }
    const splitPath = fileCsvPaths.split(',');
    if (splitPath?.length > 0) {
      splitPath.forEach(filePath => {
        if (filePath && filePath.length > 5) {
          this.patientCaseSheetService.download(filePath);
        }
      });
      return;
    }
    this.patientCaseSheetService.download(fileCsvPaths);
  }

  private defineGridConfig() {
    this.patientCaseSheetService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.patientCaseSheetService.getAll().subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
