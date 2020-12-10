import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { HospitalReportDesignerMaster } from '../models/hospital-report-designer-master.model';
import { HospitalReportDesignerMasterConstants } from '../constants/hospital-report-designer-master.constant';
import { Observable } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Injectable({ providedIn: 'root' })
export class HospitalReportDesignerMasterService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: HospitalReportDesignerMaster) {
    return this.baseService.post(ApiUrl.HospitalReports.ReportDesignerMaster.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Report Master',
          HospitalReportDesignerMasterConstants.message.success.hospitalReportMasterSavedMessage
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalReportDesignerMasterConstants.message.error.hospitalReportMasterListError);
      })
    );
  }
  all(queryFilterAttribute?: QueryFilterAttribute, filterValue?: string): Observable<HospitalReportDesignerMaster[]> {
    if (!filterValue) {
      filterValue = '';
    }
    const filterKey = queryFilterAttribute | QueryFilterAttribute.none;
    const url = ApiUrl.HospitalReports.ReportDesignerMaster.getAll + filterKey + '?value=' + filterValue;
    return this.baseService.get<HospitalReportDesignerMaster[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalReportDesignerMasterConstants.message.error.hospitalReportMasterListError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.HospitalReports.ReportDesignerMaster.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Report Master',
          HospitalReportDesignerMasterConstants.message.success.hospitalReportMasterDeleteMessage
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalReportDesignerMasterConstants.message.error.hospitalReportMasterDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(resposne => {
        return resposne[0].viewHospitalReportMaster.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
