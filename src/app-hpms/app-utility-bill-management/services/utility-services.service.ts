import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { UtilityServices } from '../model/utility-services';

@Injectable()
export class UtilityServicesService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: UtilityServices) {
    return this.baseService.post(ApiUrl.UtilityManagement.UtilityService.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Utility', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  get(id: number): Observable<UtilityServices> {
    if (id === 0) {
      return of(<UtilityServices>{});
    }
    const url = ApiUrl.UtilityManagement.UtilityService.get + id;
    return this.baseService.get<UtilityServices>(url);
  }
  all(): Observable<UtilityServices[]> {
    const url = ApiUrl.UtilityManagement.UtilityService.getAll;
    return this.baseService.get<UtilityServices[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.UtilityManagement.UtilityService.delete + id).pipe(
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
        return response?.viewUtilityService;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
