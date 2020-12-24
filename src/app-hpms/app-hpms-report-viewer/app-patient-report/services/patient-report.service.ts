import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { PatientBooking } from 'app-hpms/app-hospital/patient-management/view-bookings/online-booking/models/patient-booking';
import { ReportRequest } from 'app-hpms/app-hpms-report-viewer/model/report-request.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { of } from 'rxjs';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable()
export class PatientReportService {
  constructor(private baseService: BaseService) {}
  getReportsByFilters(queryFilterAttribute: QueryFilterAttribute, value: any): Observable<PatientBooking[]> {
    const url = ApiUrl.Reports.PatientReport.GetPatientReportBy.replace('{queryFilterAttribute}', queryFilterAttribute.toString());
    return this.baseService.get<PatientBooking[]>(url + value).pipe(
      catchError(err => {
        return of([]);
      })
    );
  }
  getPeriodicReport(startDate: string, endDate: string): Observable<PatientBooking[]> {
    const reportRequest: ReportRequest = {
      queryFilterAttribute1: QueryFilterAttribute.appointmentDate,
      value1: startDate,
      queryFilterAttribute2: QueryFilterAttribute.appointmentDate,
      hasTwoFilters: true,
      value2: endDate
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
        return of([]);
      })
    );
  }
}
