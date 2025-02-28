import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { OnGoingCriticalTreatments } from '../model/on-going-critical-treatments.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Injectable()
export class OnGoingCriticalTreatmentsService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: OnGoingCriticalTreatments) {
    return this.baseService.post(ApiUrl.PatientManagement.OnGoingCriticalTreatments.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<OnGoingCriticalTreatments[]> {
    return this.baseService.get<OnGoingCriticalTreatments[]>(ApiUrl.PatientManagement.OnGoingCriticalTreatments.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<OnGoingCriticalTreatments> {
    if (id === 0) {
      return of(<OnGoingCriticalTreatments>{});
    }
    const url = ApiUrl.PatientManagement.OnGoingCriticalTreatments.get + id;
    return this.baseService.get<OnGoingCriticalTreatments>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientManagement.OnGoingCriticalTreatments.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.patientGridSettings).pipe(
      map((response: any) => {
        return response?.viewCriticalIllness;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
