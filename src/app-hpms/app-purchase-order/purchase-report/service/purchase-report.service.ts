import { Injectable } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { PurchaseOrderDetails } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-details.model';
import { PurchaseOrderMaster } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-master.model';
import { PurchaseOrderService } from 'app-hpms/app-purchase-order/purchase-order-list/services/purchase-order.service';
import { Observable } from 'rxjs';
@Injectable()
export class PurchaseReportService {
  constructor(private purchaseOrderService: PurchaseOrderService, private fieldHelperService: FieldHelperService) {}
  getPurchaseItemsByDate(date: string, toDate: string): Observable<PurchaseOrderMaster[]> {
    const formattedDate = this.fieldHelperService.formatDateValue(date);
    const formattedToDate = this.fieldHelperService.formatDateValue(toDate);
    return this.purchaseOrderService.getPurchaseItemsByDate(formattedDate, formattedToDate);
  }
  getPurchaseDetailsById(id: number): Observable<PurchaseOrderDetails[]> {
    return this.purchaseOrderService.getAllDetails(id);
  }
  getExcelConfig(columns: GridColumns[], data: any[], title = ''): ExcelConfig {
    const excelConfig: ExcelConfig = <ExcelConfig>{};
    const displayHeaders = columns.map(a => a.displayName);
    const headerKeys = columns.map(a => a.name);
    const excelRows = [];
    data.forEach(item => {
      const excelData = [];
      headerKeys.forEach(hdr => {
        excelData.push(item[hdr]);
      });
      excelRows.push(excelData);
    });
    excelConfig.header = displayHeaders;
    excelConfig.data = excelRows;
    excelConfig.title = title || 'Purchase Report';
    excelConfig.fileNameWithoutExtension = 'Purchase Details';
    excelConfig.sheetName = 'Sheet Purchase';
    return excelConfig;
  }
  getReportGridSettings(): Observable<any> {
    return this.purchaseOrderService.getPurchaseOrderMasterGridSettings();
  }
}
