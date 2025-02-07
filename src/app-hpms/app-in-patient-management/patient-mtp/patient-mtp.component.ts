import { Component, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { Extension } from '@shared/extensions/extension';
import { ExcelService } from '@shared/services/excel.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { SearchListPatientMtp } from 'app-hpms/constants/query-filter.constant';
import { concatMap, filter } from 'rxjs/operators';
import { Mtp } from './model/mtp.model';
import { InPatientMtpService } from './services/in-patient-mtp.service';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-patient-mtp',
  templateUrl: './patient-mtp.component.html',
  styleUrls: ['./patient-mtp.component.scss']
})
export class PatientMtpComponent extends BaseFields implements OnInit {
  allGridData: Mtp[] = [];
  editData: Mtp = <Mtp>{};
  displayModal = false;
  queryFilterAttribute: QueryFilterAttribute = QueryFilterAttribute.createdDate;

  constructor(
    private inPatientMtpService: InPatientMtpService,
    private excelService: ExcelService,
    private confirmDialogService: ConfirmDialogService,
    private helperService: HelperService
  ) {
    super();
  }

  ngOnInit() {
    this.searchList = SearchListPatientMtp;
    this.defineGridConfig();
  }

  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editData = selectedRow.data as Mtp;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.inPatientMtpService.delete(this.editData.mtpid))
        )
        .subscribe(() => this.loadGrid());
      return;
    }
    this.openDialog(false);
  }
  searchClick($event) {
    const filterKey = parseInt($event.id, 10);
    this.queryFilterAttribute = <QueryFilterAttribute>filterKey;
    this.filterValue = $event.value;
    this.loadGrid();
  }
  private defineGridConfig() {
    this.inPatientMtpService.getGridSettings().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  private loadGrid() {
    this.allGridData = [];
    this.inPatientMtpService.getAll(this.queryFilterAttribute, this.filterValue).subscribe(response => {
      this.allGridData = Extension.isValidObject(response) ? response : undefined;
    });
  }
  openDialog(isNew): void {
    const id = isNew ? 0 : this.editData?.mtpid;
    this.helperService.redirectToRouteWithParam(['layout/patientHome/patientMtpReports', id]);
  }
  onModalClose($event) {
    if ($event) {
      this.displayModal = false;
      this.queryFilterAttribute = QueryFilterAttribute.createdDate;
      this.filterValue = new Date();
      this.loadGrid();
    }
  }
  exportToExcel() {
    if (this.columnDefinition?.length > 0 && this.allGridData?.length > 0) {
      const execlConfig = this.inPatientMtpService.getExcelConfig(this.columnDefinition, this.allGridData, 'Patient MTP Report');
      this.excelService.generateExcel(execlConfig);
    }
  }
}
