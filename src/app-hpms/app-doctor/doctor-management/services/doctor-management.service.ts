import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { DoctorsMaster } from 'app-hpms/app-doctor/model/doctors-master.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Injectable({ providedIn: 'root' })
export class DoctorManagementService {
  private _data: DoctorsMaster;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DoctorsMaster) {
    return this.baseService.post(ApiUrl.Doctor.DoctorManagement.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Doctor', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<DoctorsMaster[]> {
    return this.baseService.get<DoctorsMaster[]>(ApiUrl.Doctor.DoctorManagement.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<DoctorsMaster> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Doctor.DoctorManagement.get + id;
    return this.baseService.get<DoctorsMaster>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Doctor.DoctorManagement.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Doctor', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.doctorAppGridSettings).pipe(
      map((response: any) => {
        return response?.viewDoctor.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
