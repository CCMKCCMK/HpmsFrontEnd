import { Component, OnInit } from '@angular/core';
import { CameraActions } from '@shared/custom-controls/camera-file-upload/model/camera-actions';
import { CameraManagerService } from '@shared/custom-controls/camera-file-upload/service/camera-manager.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { CommonSearch, PatientCaseSheetFilters } from 'app-hpms/constants/query-filter.constant';
import { concatMap, filter } from 'rxjs/operators';
import { PatientCaseSheetDetailsService } from '../case-sheet-details/service/patient-case-sheet-details.service';
import { PatientCaseSheetConstant } from '../constants/patient-case-sheet.constant';
import { PatientCaseSheet } from '../models/patient-case-sheet.model';
import { PatientCaseSheetService } from '../services/patient-case-sheet.service';

@Component({
  selector: 'hpms-view-case-sheets',
  templateUrl: './view-case-sheets.component.html',
  styleUrls: ['./view-case-sheets.component.scss'],
  providers: [PatientCaseSheetService, PatientCaseSheetDetailsService]
})
export class ViewCaseSheetsComponent extends BaseFields implements OnInit {
  allGridData: PatientCaseSheet[] = [];
  editData: PatientCaseSheet = <PatientCaseSheet>{};
  displayModal = false;
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.none;
  _totalUploadedRecords: number;
  constructor(
    private patientCaseSheetService: PatientCaseSheetService,
    private patientCaseSheetDetailsService: PatientCaseSheetDetailsService,
    private confirmDialogService: ConfirmDialogService,
    private cameraManagerService: CameraManagerService
  ) {
    super();
  }

  ngOnInit() {
    this.defineGridConfig();
    this.loadGrid();
    const searchList = CommonSearch.concat(PatientCaseSheetFilters);
    this.searchList = searchList;
  }

  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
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
  loadNotUploadedSheets() {
    this.queryFilterAttribute = QueryFilterAttribute.notUploadedCaseSheet;
    this.allGridData = [];
    this.loadGrid();
  }
  getTotalUploadedSheets() {
    this.patientCaseSheetDetailsService.getTotalUploadedSheets().subscribe(recordCount => (this._totalUploadedRecords = recordCount));
  }
  get totalUploadedRecords() {
    return this._totalUploadedRecords;
  }
  private defineGridConfig() {
    this.patientCaseSheetService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.patientCaseSheetService.getAll(this.queryFilterAttribute, this.filterValue).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
}
