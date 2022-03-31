import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { DoctorsSchedule } from 'app-hpms/app-doctor/model/doctors-schedule.model';
@Injectable()
export class DoctorScheduleService {
  private _data: DoctorsSchedule;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DoctorsSchedule) {
    return this.baseService.post(ApiUrl.Doctor.DoctorManagement.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Notification', '');
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getAll(): Observable<DoctorsSchedule[]> {
    return this.baseService.get<DoctorsSchedule[]>(ApiUrl.Doctor.DoctorManagement.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  get(id): Observable<DoctorsSchedule> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Doctor.DoctorManagement.get + id;
    return this.baseService.get<DoctorsSchedule>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Doctor.DoctorManagement.delete + id;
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
        return response?.viewDoctorSchedule?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
