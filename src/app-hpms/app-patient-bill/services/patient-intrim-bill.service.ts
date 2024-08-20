import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PatientIntrimBillReport } from '../model/patient-intrim-bill-report.mpdel';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
@Injectable({ providedIn: 'root' })
export class PatientIntrimBillService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: PatientIntrimBill) {
    return this.baseService.post(ApiUrl.PatientBills.intrimBills.save, data).pipe(
      map(response => {
        //    this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return of(0);
        //return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(patientId: number, bookingId: number): Observable<PatientIntrimBill[]> {
    const apiUrl = ApiUrl.PatientBills.intrimBills.getAll + patientId?.toString() + '/' + bookingId?.toString();
    return this.baseService.get<PatientIntrimBill[]>(apiUrl).pipe(
      catchError(err => {
        return of([]); //this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getIntrimBillReport(bookingDate: string): Observable<PatientIntrimBillReport[]> {
    const apiUrl =
      ApiUrl.PatientBills.intrimBills.billReport.replace('{filterBy}', QueryFilterAttribute.createdDate.toString()) + bookingDate;
    return this.baseService.get<PatientIntrimBillReport[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<PatientIntrimBill> {
    const url = ApiUrl.PatientBills.intrimBills.get.replace('{id}', id);
    return this.baseService.get<PatientIntrimBill>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientBills.intrimBills.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Bill Entity Type', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getReportGridSettings() {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response?.patientIntrimBillReport;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  isValidBillItem(billItem): boolean {
    if (billItem !== undefined && billItem !== null) {
      return true;
    }
    this.snackBarService.infoNotification('', 'Please select item for billing');
    return false;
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
    excelConfig.title = [title || 'View Patient Intrim Bill'];
    excelConfig.fileNameWithoutExtension = 'Patient Intrim Bill';
    excelConfig.sheetName = 'Intrim Bill';
    return excelConfig;
  }
}
