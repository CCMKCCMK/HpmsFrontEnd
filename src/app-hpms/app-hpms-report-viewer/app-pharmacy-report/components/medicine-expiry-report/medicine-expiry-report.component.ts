import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../../services/pharmacy-report.service';

@Component({
  selector: 'hpms-medicine-expiry-report',
  templateUrl: './medicine-expiry-report.component.html',
  styleUrls: ['./medicine-expiry-report.component.scss'],
  providers: [PharmacyReportService]
})
export class MedicineExpiryReportComponent extends BaseFields implements OnInit {
  expiryDate: string;
  expiryDays: number = 5;
  gridData: Drugs[];
  constructor(
    private pharmacyReportService: PharmacyReportService,
    private snackBarService: SnackBarService,
    private excelService: ExcelService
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
  expiryDateChange($event) {
    this.expiryDate = $event;
  }
  exportToExcel() {
    if (this.columnDefinition && this.gridData && this.columnDefinition.length > 0 && this.gridData.length > 0) {
      const execlConfig = this.pharmacyReportService.getExcelConfig(
        this.columnDefinition,
        this.gridData,
        'Drugs about to expire or expired'
      );
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  private loadGrid() {
    if (!this.expiryDate || !this.expiryDays) {
      return of([]);
    }
    return this.pharmacyReportService.getMedicineExpiryReport(this.expiryDate, this.expiryDays).pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getPharmacyReportGridSettings('drugExpiryReport');
  }
}
