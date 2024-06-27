import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PeriodicReport } from 'app-hpms/commons/model/periodic-report.model';
import { of } from 'rxjs';
import { concatMap, tap } from 'rxjs/operators';
import { PharmacyReportService } from '../services/pharmacy-report.service';

@Component({
  selector: 'hpms-pharmacy-periodic-report',
  templateUrl: './pharmacy-periodic-report.component.html',
  styleUrls: ['./pharmacy-periodic-report.component.scss'],
  providers: [PharmacyReportService]
})
export class PharmacyPeriodicReportComponent extends BaseFields {
  startDate: string;
  endDate: string;
  gridData: any[];
  private isSalesReport: boolean;
  constructor(
    private pharmacyReportService: PharmacyReportService,
    private excelService: ExcelService,
    private snackBarService: SnackBarService
  ) {
    super();
  }
  searchClick() {
    this.gridData = [];
    this.loadGrid().subscribe();
  }
  exportToExcel() {
    if (this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0) {
      const title = this.isSalesReport ? 'Sales Report from' : 'Medical bills from';
      const execlConfig = this.pharmacyReportService.getExcelConfig(
        this.columnDefinition,
        this.gridData,
        title + this.startDate + ' to ' + this.endDate
      );
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  startDateChange($event) {
    this.startDate = $event;
  }
  endDateChange($event) {
    this.endDate = $event;
  }

  salesReportChange($event) {
    this.isSalesReport = $event?.target?.checked;
  }
  private loadGrid() {
    if (!this.startDate) {
      return of([]);
    }
    return this.loadColumnConfig().pipe(
      concatMap(() => this.pharmacyReportService.getPeriodicReport(this.startDate, this.endDate, this.isSalesReport)),
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getReportGridSettings(this.isSalesReport).pipe(
      tap(columns => {
        this.columnDefinition = columns;
      })
    );
  }
}
