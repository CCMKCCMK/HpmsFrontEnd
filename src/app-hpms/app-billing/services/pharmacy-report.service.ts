import { Injectable } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { BaseService } from '@shared/services/base.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { PeriodicReport } from 'app-hpms/commons/model/periodic-report.model';
import { ReportRequest } from 'app-hpms/commons/model/report-request.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { of } from 'rxjs';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable()
export class PharmacyReportService {
  constructor(private baseService: BaseService, private fieldHelperService: FieldHelperService, private snackBarService: SnackBarService) {}
  getMedicineExpiryReport(date: string, expiryInDays: number): Observable<Drugs[]> {
    const formattedDate = this.fieldHelperService.formatDateValue(date);
    const url = ApiUrl.Reports.PharmacyReport.GetMedicineExpiryReports.replace('{date}', formattedDate);
    return this.baseService.get<Drugs[]>(url + expiryInDays.toString()).pipe(
      catchError(() => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
  }
  getPharmacyStockReport(): Observable<Drugs[]> {
    const url = ApiUrl.Reports.PharmacyReport.GetPharmacyStockReport;
    return this.baseService.get<Drugs[]>(url).pipe(
      catchError(() => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
  }
  getMedicineReportByVendor(vendorName: string): Observable<Drugs[]> {
    const url = ApiUrl.Reports.PharmacyReport.GetMedicineReportByVendor + vendorName;
    return this.baseService.get<Drugs[]>(url).pipe(
      catchError(() => {
        return of([]);
      })
    );
  }
  getPharmacyRackReport(rackNumber: string): Observable<Drugs[]> {
    const url = ApiUrl.Reports.PharmacyReport.GetPharmacyRackReport + rackNumber;
    return this.baseService.get<Drugs[]>(url).pipe(
      catchError(() => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
  }
  getPeriodicReport(startDate: string, endDate: string, isSalesReport?: boolean): Observable<any> {
    const reportRequest: ReportRequest = {
      queryFilterAttribute1: QueryFilterAttribute.createdDate,
      value1: startDate,
      queryFilterAttribute2: QueryFilterAttribute.createdDate,
      hasTwoFilters: Boolean(endDate),
      value2: endDate ? endDate : null
    };
    return isSalesReport ? this.getSalesReports(reportRequest) : this.getReports(reportRequest);
  }
  getReportGridSettings(isSalesReport?: boolean): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return isSalesReport ? response?.salesReportGrid : response?.reportGrid;
      }),
      catchError(() => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
  }
  getPharmacyReportGridSettings(gridKey: string): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response && response[gridKey] ? response[gridKey] : [];
      }),
      catchError(() => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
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
    excelConfig.title = title || 'View List of Drugs';
    excelConfig.fileNameWithoutExtension = 'Drug Details';
    excelConfig.sheetName = 'Sheet Drugs';
    return excelConfig;
  }

  private getReports(reportRequest: ReportRequest): Observable<any> {
    const url = ApiUrl.Reports.PharmacyReport.GetReports;
    return this.baseService.post(url, reportRequest).pipe(
      catchError(() => {
        return of([]);
      })
    );
  }
  private getSalesReports(reportRequest: ReportRequest): Observable<any> {
    const url = ApiUrl.Reports.PharmacyReport.GetSalesReports;
    return this.baseService.post(url, reportRequest).pipe(
      catchError(() => {
        return of([]);
      })
    );
  }
}
