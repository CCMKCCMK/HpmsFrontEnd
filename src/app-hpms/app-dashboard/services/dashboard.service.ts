import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApplicationDashboardDetail } from '../model/application-dashboard-detail';
import { ApplicationDashboardWidget } from '../model/application-dashboard-widget';
@Injectable()
export class DashboardService {
  constructor(private baseService: BaseService, private helperService: HelperService) {}
  getInPatientInfo(dateParam: string): Observable<ApplicationDashboardWidget> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getInPatientInfo + dateParam;
    return this.baseService.get<ApplicationDashboardWidget>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getOutPatientInfo(dateParam: string): Observable<ApplicationDashboardWidget> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getOutPatientInfo + dateParam;
    return this.baseService.get<ApplicationDashboardWidget>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getMedicalBillingInfo(dateParam: string): Observable<ApplicationDashboardWidget> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getMedicalBillingInfo + dateParam;
    return this.baseService.get<ApplicationDashboardWidget>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getLabBillingInfo(dateParam: string): Observable<ApplicationDashboardWidget> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getLabBillingInfo + dateParam;
    return this.baseService.get<ApplicationDashboardWidget>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getScheduledSurgeyInfo(dateParam: string): Observable<ApplicationDashboardWidget> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getScheduledSurgeyInfo + dateParam;
    return this.baseService.get<ApplicationDashboardWidget>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAvailableBedInfo(): Observable<ApplicationDashboardWidget> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getAvailableBedInfo;
    return this.baseService.get<ApplicationDashboardWidget>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getNewAdmissionsInfo(dateParam: string): Observable<ApplicationDashboardDetail[]> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getNewAdmissionsInfo + dateParam;
    return this.baseService.get<ApplicationDashboardDetail[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getMtpInfo(dateParam: string): Observable<ApplicationDashboardDetail[]> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getMtpInfo + dateParam;
    return this.baseService.get<ApplicationDashboardDetail[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getExpiredMedicineInfo(dateParam: string): Observable<ApplicationDashboardDetail[]> {
    const apiUrl = ApiUrl.ApplicationDashboard.Dashboard.getExpiredMedicineInfo + dateParam;
    return this.baseService.get<ApplicationDashboardDetail[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
}
