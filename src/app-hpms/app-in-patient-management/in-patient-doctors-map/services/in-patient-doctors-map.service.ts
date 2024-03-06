import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { InPatientDoctorsMap } from 'app-hpms/app-in-patient-management/model/in-patient-doctors-map.model';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
@Injectable({ providedIn: 'root' })
export class InPatientDoctorMapService {
  private _data: InPatientDoctorsMap;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: InPatientDoctorsMap) {
    return this.baseService.post(ApiUrl.InPatient.InPatientDoctorsMap.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Save', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAll(patientId: number): Observable<InPatientDoctorsMap[]> {
    const url = `${ApiUrl.InPatient.InPatientDoctorsMap.all}/${patientId}`;
    return this.baseService.get<InPatientDoctorsMap[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<InPatientDoctorsMap> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.InPatient.InPatientDoctorsMap.get + id;
    return this.baseService.get<InPatientDoctorsMap>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.InPatient.InPatientDoctorsMap.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Delete', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.inPatientAppGridSettings).pipe(
      map((response: any) => {
        return response?.viewInPatientDoctorMap.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.gridSettingsError);
      })
    );
  }
}
