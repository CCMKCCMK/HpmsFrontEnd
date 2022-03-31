
import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { DoctorsServicesMap } from 'app-hpms/app-doctor/model/doctors-services-map.model';
@Injectable()
export class DoctorServiceMapService {
  private _data: DoctorsServicesMap;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DoctorsServicesMap) {
    return this.baseService.post(ApiUrl.Doctor.DoctorsServicesMap.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Notification', '');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getAll(): Observable<DoctorsServicesMap[]> {
    return this.baseService.get<DoctorsServicesMap[]>(ApiUrl.Doctor.DoctorsServicesMap.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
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
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Doctor.DoctorsServicesMap.delete + id;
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
