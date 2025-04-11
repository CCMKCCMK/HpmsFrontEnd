import { Component, OnInit, ViewChild } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../services/pharmacy-report.service';
import { ClrStackBlock } from '@clr/angular';
@Component({
  selector: 'hpms-medicine-stock-report',
  templateUrl: './medicine-stock-report.component.html',
  styleUrls: ['./medicine-stock-report.component.scss'],
  providers: [PharmacyReportService]
})
export class MedicineStockReportComponent extends BaseFields implements OnInit {
  gridData: Drugs[];
  private groupReport: boolean;
  @ViewChild('lazyBlock') lazyBlock!: ClrStackBlock;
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
  get displayGrid(): boolean {
    return this.columnDefinition?.length > 0 && this.gridData?.length > 0 && !this.groupReport;
  }
  groupByMedicine($event) {
    this.groupReport = $event?.target?.checked;
  }
  resetChildren(): void {
    this.lazyBlock.expanded = false;
  }
  exportToExcel() {
    if (this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0) {
      const execlConfig = this.pharmacyReportService.getExcelConfig(this.columnDefinition, this.gridData);
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  private loadGrid() {
    if (this.gridData && this.gridData.length > 0) {
      return of(this.gridData);
    }
    return this.pharmacyReportService.getPharmacyStockReport().pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getPharmacyReportGridSettings('pharmacyStockReport');
  }
}
