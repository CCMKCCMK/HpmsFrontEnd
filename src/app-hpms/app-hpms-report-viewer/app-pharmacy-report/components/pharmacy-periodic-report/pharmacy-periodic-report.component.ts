import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PeriodicReport } from 'app-hpms/app-hpms-report-viewer/model/periodic-report.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../../services/pharmacy-report.service';

@Component({
  selector: 'hpms-pharmacy-periodic-report',
  templateUrl: './pharmacy-periodic-report.component.html',
  styleUrls: ['./pharmacy-periodic-report.component.scss'],
  providers: [PharmacyReportService]
})
export class PharmacyPeriodicReportComponent extends BaseFields implements OnInit {
  startDate: string;
  endDate: string;
  gridData: PeriodicReport[];
  constructor(
    private pharmacyReportService: PharmacyReportService,
    private excelService: ExcelService,
    private snackBarService: SnackBarService
  ) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig().subscribe(columns => {
      this.columnDefinition = columns;
    });
  }
  searchClick() {
    this.gridData = [];
    this.loadGrid().subscribe();
  }
  exportToExcel() {
    if (this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0) {
      const execlConfig = this.pharmacyReportService.getExcelConfig(
        this.columnDefinition,
        this.gridData,
        'Medical bills from ' + this.startDate + ' to ' + this.endDate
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
  private loadGrid() {
    if (!this.startDate) {
      return of([]);
    }
    return this.pharmacyReportService.getPeriodicReport(this.startDate, this.endDate).pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getReportGridSettings();
  }
}
