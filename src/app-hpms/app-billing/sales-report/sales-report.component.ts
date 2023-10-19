import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { SalesReportService } from './service/sales-report.service';
import { MedicalBilling } from 'app-hpms/app-billing/view-medical-bills/model/medical-billing';
import { MedicalBillService } from 'app-hpms/app-billing/view-medical-bills/services/medical-bill.service';

@Component({
  selector: 'hpms-sales-report',
  templateUrl: './sales-report.component.html',
  styleUrls: ['./sales-report.component.scss'],
  providers: [MedicalBillService, SalesReportService]
})
export class SalesReportComponent extends BaseFields implements OnInit {
  selectedDate: string;
  medicalBillings: MedicalBilling[];
  constructor(
    private salesReportService: SalesReportService,
    private snackBarService: SnackBarService,
    private excelService: ExcelService
  ) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig().subscribe(columns => {
      const config = columns as any;
      if (config && config.length > 0) {
        this.columnDefinition = config[0].viewDrugs.columnConfig;
      }
    });
  }
  searchClick() {
    this.medicalBillings = [];
    this.loadGrid().subscribe();
  }
  onSelectedDateChange($event) {
    this.selectedDate = $event;
  }
  exportToExcel() {
    if (this.columnDefinition && this.medicalBillings && this.columnDefinition.length > 0 && this.medicalBillings.length > 0) {
      const execlConfig = this.salesReportService.getExcelConfig(this.columnDefinition, this.medicalBillings, 'Sales Report');
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  private loadGrid() {
    if (!this.selectedDate) {
      return of([]);
    }
    return this.salesReportService.getSalesItemsByDate(this.selectedDate).pipe(
      tap(response => {
        this.medicalBillings = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.salesReportService.getReportGridSettings();
  }
}
