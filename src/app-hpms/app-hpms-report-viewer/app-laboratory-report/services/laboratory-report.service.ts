import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { PeriodicReport } from 'app-hpms/app-hpms-report-viewer/model/periodic-report.model';
import { ReportRequest } from 'app-hpms/app-hpms-report-viewer/model/report-request.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { of } from 'rxjs';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable()
export class LaboratoryReportService {
  constructor(private baseService: BaseService) {}
  getReportsByTestName(testName: string): Observable<PeriodicReport[]> {
    const reportRequest: ReportRequest = {
      queryFilterAttribute1: QueryFilterAttribute.testId,
      value1: testName
    };
    return this.getReports(reportRequest);
  }
  getPeriodicReport(startDate: string, endDate: string): Observable<PeriodicReport[]> {
    const reportRequest: ReportRequest = {
      queryFilterAttribute1: QueryFilterAttribute.createdDate,
      value1: startDate,
      queryFilterAttribute2: QueryFilterAttribute.createdDate,
      hasTwoFilters: true,
      value2: endDate
    };
    return this.getReports(reportRequest);
  }
  getGridSettings(): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response && response?.reportGrid ? response?.reportGrid : [];
      }),
      catchError(err => {
        return of([]);
      })
    );
  }
  private getReports(reportRequest: ReportRequest): Observable<PeriodicReport[]> {
    const id = '';
    const url = ApiUrl.Reports.LaboratoryReport.GetReports;
    return this.baseService.post(url, reportRequest).pipe(
      catchError(err => {
        return of([]);
      })
    );
  }
}
