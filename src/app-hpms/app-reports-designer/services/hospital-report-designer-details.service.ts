import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { HospitalReportDesignerDetails } from '../models/hospital-report-designer-details.model';
import { HospitalReportDesignerDetailsConstants } from '../constants/hospital-report-designer-details.constant';
import { Observable } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Injectable({ providedIn: 'root' })
export class HospitalReportDesignerDetailsService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: HospitalReportDesignerDetails) {
    return this.baseService.post(ApiUrl.HospitalReports.ReportDesignerDetails.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Report',
          HospitalReportDesignerDetailsConstants.message.success.hospitalReportDetailsSavedMessage
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalReportDesignerDetailsConstants.message.error.hospitalReportDetailsListError);
      })
    );
  }
  all(queryFilterAttribute?: QueryFilterAttribute, filterValue?: string): Observable<HospitalReportDesignerDetails[]> {
    if (!filterValue) {
      filterValue = '';
    }
    const filterKey = queryFilterAttribute | QueryFilterAttribute.none;
    const url = ApiUrl.HospitalReports.ReportDesignerDetails.getAll + filterKey + '?value=' + filterValue;
    return this.baseService.get<HospitalReportDesignerDetails[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalReportDesignerDetailsConstants.message.error.hospitalReportDetailsListError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.HospitalReports.ReportDesignerDetails.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Report',
          HospitalReportDesignerDetailsConstants.message.success.hospitalReportDetailsDeleteMessage
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(
          err,
          HospitalReportDesignerDetailsConstants.message.error.hospitalReportDetailsDeleteError
        );
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(resposne => {
        return resposne[0].viewHospitalReportDetails.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
