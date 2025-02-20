import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { UtilityServiceMaster } from '../model/utility-service-master';

@Injectable()
export class UtilityMasterService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: UtilityServiceMaster) {
    return this.baseService.post(ApiUrl.UtilityManagement.UtilityMaster.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Utility', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  get(id: number): Observable<UtilityServiceMaster> {
    if (id === 0) {
      return of(<UtilityServiceMaster>{});
    }
    const url = ApiUrl.UtilityManagement.UtilityMaster.get + id;
    return this.baseService.get<UtilityServiceMaster>(url);
  }
  all(): Observable<UtilityServiceMaster[]> {
    const url = ApiUrl.UtilityManagement.UtilityMaster.getAll;
    return this.baseService.get<UtilityServiceMaster[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.UtilityManagement.UtilityMaster.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Utility', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.utilityGridSettings).pipe(
      map((response: any) => {
        return response?.viewUtilityMaster;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
