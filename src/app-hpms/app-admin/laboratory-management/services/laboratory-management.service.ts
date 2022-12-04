import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { LabRegistration } from '../model/lab-registration.model';
import { LaboratoryManagementConstant } from '../constants/laboratory-management.constant';

@Injectable({ providedIn: 'root' })
export class LabManagementService {
  private _data: LabRegistration;
  private labRegistrations: LabRegistration[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: LabRegistration) {
    return this.baseService.post(ApiUrl.Laboratory.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Laboratory', LaboratoryManagementConstant.message.success.saveLabDetails);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryManagementConstant.message.error.saveLabDetailsError);
      })
    );
  }
  getAll(): Observable<LabRegistration[]> {
    if (this.labRegistrations && this.labRegistrations.length > 0) {
      return of(this.labRegistrations);
    }
    return this.baseService.get<LabRegistration[]>(ApiUrl.Laboratory.getAll).pipe(
      tap(data => (this.labRegistrations = data)),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryManagementConstant.message.error.allLabFetchError);
      })
    );
  }
  get(id): Observable<LabRegistration> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Laboratory.get.replace('{id}', id);
    return this.baseService.get<LabRegistration>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryManagementConstant.message.error.allLabFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Laboratory.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Laboratory', LaboratoryManagementConstant.message.success.labDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryManagementConstant.message.error.labDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewLab.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
