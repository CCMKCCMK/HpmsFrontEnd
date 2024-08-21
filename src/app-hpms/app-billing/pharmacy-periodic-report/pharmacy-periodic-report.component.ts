import { Component } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { concatMap, tap } from 'rxjs/operators';
import { PharmacyReportService } from '../services/pharmacy-report.service';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';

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
  private isDrugLicenseReport: boolean;
  private excelColumnDefinition: GridColumns[] = [];
  constructor(
    private pharmacyReportService: PharmacyReportService,
    private excelService: ExcelService,
    private snackBarService: SnackBarService
  ) {
    super();
  }
  searchClick() {
    this.gridData = [];
    this.loadGrid().subscribe(() => this.filterColumnsByReportSettings());
  }
  exportToExcel() {
    if (this.excelColumnDefinition?.length > 0 && this.gridData?.length > 0) {
      const title = this.isSalesReport ? 'Sales Report from ' : 'Medical bills from ';
      const execlConfig = this.pharmacyReportService.getExcelConfig(
        this.excelColumnDefinition,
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
    if (this.isSalesReport) {
      const excluedColumns = ['availableOrder', 'prescribedDoctor'];
      this.excelColumnDefinition = this.columnDefinition.filter(x => !(excluedColumns.indexOf(x.name) > -1));
    } else {
      this.excelColumnDefinition = this.columnDefinition;
    }
  }
  drugLicenseReportChange($event) {
    this.isDrugLicenseReport = $event?.target?.checked;
    if (this.isDrugLicenseReport) {
      const excluedColumns = ['availableOrder', 'vendorName'];
      this.excelColumnDefinition = this.columnDefinition.filter(x => !(excluedColumns.indexOf(x.name) > -1));
    } else {
      this.excelColumnDefinition = this.columnDefinition;
    }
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
  private filterColumnsByReportSettings() {
    if (this.isSalesReport && this.isDrugLicenseReport) {
      const bothExcluedColumns = ['availableOrder', 'prescribedDoctor', 'vendorName'];
      this.excelColumnDefinition = this.columnDefinition.filter(x => !(bothExcluedColumns.indexOf(x.name) > -1));
    } else if (this.isSalesReport) {
      const salesExcluedColumns = ['availableOrder', 'prescribedDoctor'];
      this.excelColumnDefinition = this.columnDefinition.filter(x => !(salesExcluedColumns.indexOf(x.name) > -1));
    } else if (this.isDrugLicenseReport) {
      const excluedColumns = ['availableOrder', 'vendorName'];
      this.excelColumnDefinition = this.columnDefinition.filter(x => !(excluedColumns.indexOf(x.name) > -1));
    } else {
      this.excelColumnDefinition = this.columnDefinition;
    }
  }
}
