import { Injectable } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PharmacyRegistration } from 'app-hpms/app-admin/pharmacy-management/model/pharmacy-registration.model';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';
import { PurchaseGstReport } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-gst-report.model';
import { PurchaseOrderDetails } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-details.model';
import { PurchaseOrderService } from 'app-hpms/app-purchase-order/purchase-order-list/services/purchase-order.service';
import { Observable } from 'rxjs';
import { concatMap, tap } from 'rxjs/operators';
@Injectable()
export class PurchaseReportService {
  private pharmacyRegistration: PharmacyRegistration;
  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private pharmacyManagementService: PharmacyManagementService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}
  getPurchaseItemsByDate(date: string, toDate: string): Observable<PurchaseGstReport[]> {
    const formattedDate = this.dateFieldHelperService.formatDateValue(date);
    const formattedToDate = this.dateFieldHelperService.formatDateValue(toDate);
    return this.purchaseOrderService.getPurchaseGstReportByDate(formattedDate, formattedToDate);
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
    if (this.pharmacyRegistration) {
      const titleRows = [
        this.pharmacyRegistration?.name,
        this.pharmacyRegistration?.address,
        this.pharmacyRegistration?.email,
        this.pharmacyRegistration?.phone,
        title || 'Purchase Report'
      ];
      excelConfig.title = titleRows;
    }
    excelConfig.fileNameWithoutExtension = 'Purchase Details';
    excelConfig.sheetName = 'Sheet Purchase';
    return excelConfig;
  }
  getReportGridSettings(): Observable<any> {
    return this.pharmacyManagementService.getAll().pipe(
      tap(pharmacyDetails => {
        if (pharmacyDetails?.length > 0) {
          this.pharmacyRegistration = pharmacyDetails[0];
        }
      }),
      concatMap(() => this.purchaseOrderService.getPurchaseGstReportGridSettings())
    );
  }
}
