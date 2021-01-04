import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';

import { Observable, of } from 'rxjs';
import { HospitalMaster } from '../model/hospital-master.model';
import { HospitalManagementConstants } from '../constants/hospital-management.constant';

@Injectable({ providedIn: 'root' })
export class HospitalManagementService {
  private _data: HospitalMaster;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: HospitalMaster) {
    return this.baseService.post(ApiUrl.Hospital.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Hospital', HospitalManagementConstants.message.success.saveHospitalDetails);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalManagementConstants.message.error.saveHospitalDetailsError);
      })
    );
  }
  get(id): Observable<HospitalMaster> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Hospital.get.replace('{id}', id);
    return this.baseService.get<HospitalMaster>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, HospitalManagementConstants.message.error.fecthHospitalDetailsError);
      })
    );
  }
}
