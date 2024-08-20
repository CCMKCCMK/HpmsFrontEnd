import { Injectable } from '@angular/core';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientBooking } from 'app-hpms/app-in-patient-management/patient-management/view-bookings/online-booking/models/patient-booking';
import { ReportRequest } from 'app-hpms/commons/model/report-request.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { of } from 'rxjs';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PatientReportService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService) {}
  getReportsByFilters(queryFilterAttribute: QueryFilterAttribute, value: any): Observable<PatientBooking[]> {
    const url = ApiUrl.Reports.PatientReport.GetPatientReportBy.replace('{queryFilterAttribute}', queryFilterAttribute.toString());
    return this.baseService.get<PatientBooking[]>(url + value).pipe(
      catchError(err => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
  }
  getPeriodicReport(startDate: string, endDate: string): Observable<PatientBooking[]> {
    const reportRequest: ReportRequest = {
      queryFilterAttribute1: QueryFilterAttribute.appointmentDate,
      value1: startDate,
      queryFilterAttribute2: QueryFilterAttribute.appointmentDate,
      hasTwoFilters: Boolean(endDate),
      value2: endDate ? endDate : null
    };
    return this.getReports(reportRequest);
  }
  getPatientReportGridSettings(): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response && response?.patientReportByDate ? response?.patientReportByDate : [];
      }),
      catchError(err => {
        return of([]);
      })
    );
  }
  getPatientReport2GridSettings(): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response && response?.patientReport ? response?.patientReport : [];
      }),
      catchError(err => {
        return of([]);
      })
    );
  }
  private getReports(reportRequest: ReportRequest): Observable<PatientBooking[]> {
    const url = ApiUrl.Reports.PatientReport.GetReports;
    return this.baseService.post(url, reportRequest).pipe(
      catchError(err => {
        this.snackBarService.errorNotification('No Data', GlobalMessageConstants.message.error.noItemsFetchError);
        return of([]);
      })
    );
  }
  getExcelConfig(columns: GridColumns[], data: PatientBooking[]): ExcelConfig {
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
    excelConfig.title = ['View List of Patient '];
    excelConfig.fileNameWithoutExtension = 'Patient Report';
    excelConfig.sheetName = 'Sheet Patient Report';
    return excelConfig;
  }
}
