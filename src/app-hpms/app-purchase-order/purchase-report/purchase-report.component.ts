import { Component, OnInit } from '@angular/core';
import { ExcelService } from '@shared/services/excel.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PurchaseReportService } from './service/purchase-report.service';
import { PurchaseOrderDetails } from '../purchase-order-list/model/purchase-order-details.model';
import { PurchaseOrderMaster } from '../purchase-order-list/model/purchase-order-master.model';
import { PurchaseOrderService } from '../purchase-order-list/services/purchase-order.service';
@Component({
  selector: 'hpms-purchase-report',
  templateUrl: './purchase-report.component.html',
  styleUrls: ['./purchase-report.component.scss'],
  providers: [PurchaseOrderService, PurchaseReportService]
})
export class PurchaseReportComponent extends BaseFields implements OnInit {
  selectedDate: string;
  selectedToDate: string;
  purchaseOrders: PurchaseOrderMaster[] = [];
  _purchaseOrderDetails: PurchaseOrderDetails[] = [];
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
    this.purchaseOrders = [];
    this.loadGrid().subscribe();
  }
  onSelectedDateChange($event) {
    this.selectedDate = $event;
  }
  onSelectedToDateChange($event) {
    this.selectedToDate = $event;
  }
  fetchChildren(purchaseOrder: PurchaseOrderMaster) {
    const hasDetails = this.purchaseOrderDetails?.some(x => x?.poid === purchaseOrder?.poid);
    if (hasDetails) {
      return;
    }
    const temPoDetails = this._purchaseOrderDetails;
    this._purchaseOrderDetails = [];
    this.purchaseReportService.getPurchaseDetailsById(purchaseOrder?.poid).subscribe(items => {
      this._purchaseOrderDetails = temPoDetails?.length > 0 ? temPoDetails.concat(items) : items;
    });
  }

  resetStackView() {
    this.purchaseOrders = [];
    this._purchaseOrderDetails = [];
  }
  exportToExcel() {
    if (this.columnDefinition?.length > 0 && this.purchaseOrders?.length > 0) {
      const execlConfig = this.purchaseReportService.getExcelConfig(this.columnDefinition, this.purchaseOrders, 'Purchase Report');
      this.excelService.generateExcel(execlConfig);
    } else {
      this.snackBarService.errorNotification('No Data', 'There is no records to export.');
    }
  }
  get purchaseOrderDetails(): PurchaseOrderDetails[] {
    return this._purchaseOrderDetails;
  }
  private loadGrid() {
    if (!this.selectedDate || !this.selectedToDate) {
      return of([]);
    }
    return this.purchaseReportService.getPurchaseItemsByDate(this.selectedDate, this.selectedToDate).pipe(
      tap(response => {
        this.purchaseOrders = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.purchaseReportService.getReportGridSettings();
  }
}
