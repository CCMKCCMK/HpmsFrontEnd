import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { DoctorsServicesMap } from '../../model/doctors-services-map.model';
@Injectable({ providedIn: 'root' })
export class DoctorServiceMapService {
  private _data: DoctorsServicesMap;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DoctorsServicesMap) {
    return this.baseService.post(ApiUrl.Doctor.DoctorsServicesMap.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Doctor', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<DoctorsServicesMap[]> {
    return this.baseService.get<DoctorsServicesMap[]>(ApiUrl.Doctor.DoctorsServicesMap.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<DoctorsServicesMap> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Doctor.DoctorsServicesMap.get + id;
    return this.baseService.get<DoctorsServicesMap>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Doctor.DoctorsServicesMap.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Doctor', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.doctorAppGridSettings).pipe(
      map((response: any) => {
        return response?.viewDoctorService.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
