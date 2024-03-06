import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { DoctorsSchedule } from '../../model/doctors-schedule.model';
@Injectable({ providedIn: 'root' })
export class DoctorScheduleService {
  private _data: DoctorsSchedule;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DoctorsSchedule) {
    return this.baseService.post(ApiUrl.Doctor.DoctorsSchedule.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Map Doctor', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(queryFilterAttribute: QueryFilterAttribute, filterValue: string): Observable<DoctorsSchedule[]> {
    const url = ApiUrl.Doctor.DoctorsSchedule.all + queryFilterAttribute + '?value=' + filterValue;
    return this.baseService.get<DoctorsSchedule[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<DoctorsSchedule> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Doctor.DoctorsSchedule.get + id;
    return this.baseService.get<DoctorsSchedule>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Doctor.DoctorsSchedule.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Map Doctor', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return of({});
        //return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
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
