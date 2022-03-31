import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { SupportedService } from '../model/supported-service.model';
@Injectable()
export class HospitalSupportedService {
  private _data: SupportedService;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: SupportedService) {
    return this.baseService.post(ApiUrl.HospitalSupportedService.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Notification', '');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getAll(): Observable<SupportedService[]> {
    return this.baseService.get<SupportedService[]>(ApiUrl.HospitalSupportedService.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  get(id): Observable<SupportedService> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.HospitalSupportedService.get + id;
    return this.baseService.get<SupportedService>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  delete(id) {
    const url = ApiUrl.HospitalSupportedService.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Notification', '');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map((response: any) => {
        return response?.viewHospitalSupportedService.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
