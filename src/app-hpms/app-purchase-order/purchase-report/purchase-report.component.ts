import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PurchaseReportService } from './service/purchase-report.service';
import { PurchaseOrderService } from '../purchase-order-list/services/purchase-order.service';
import { PurchaseGstReport } from '../purchase-order-list/model/purchase-gst-report.model';
@Component({
  selector: 'hpms-purchase-report',
  templateUrl: './purchase-report.component.html',
  styleUrls: ['./purchase-report.component.scss'],
  providers: [PurchaseOrderService, PurchaseReportService]
})
export class PurchaseReportComponent extends BaseFields implements OnInit {
  selectedDate: string;
  selectedToDate: string;
  gridData: PurchaseGstReport[] = [];
  constructor(
    private purchaseReportService: PurchaseReportService,
    private snackBarService: SnackBarService,
    private excelService: ExcelService
  ) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig().subscribe(columnConfig => {
      this.columnDefinition = columnConfig;
    });
  }
  searchClick() {
    this.gridData = [];
    this.loadGrid().subscribe();
  }
  onSelectedDateChange($event) {
    this.selectedDate = $event;
  }
  onSelectedToDateChange($event) {
    this.selectedToDate = $event;
  }
  exportToExcel() {
    if (this.columnDefinition?.length > 0 && this.gridData?.length > 0) {
      const title = 'Purchase Report From ' + this.selectedDate + ' to ' + this.selectedToDate;
      const execlConfig = this.purchaseReportService.getExcelConfig(this.columnDefinition, this.gridData, title);
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  private loadGrid() {
    if (!this.selectedDate || !this.selectedToDate) {
      return of([]);
    }
    return this.purchaseReportService.getPurchaseItemsByDate(this.selectedDate, this.selectedToDate).pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.purchaseReportService.getReportGridSettings();
  }
}
