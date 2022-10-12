import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { OperationTheaterPatientMap } from 'app-hpms/app-ward-bed-management/model/operation-theater-patient-map.model';
@Injectable()
export class PatientOperationTheaterMapService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: OperationTheaterPatientMap) {
    return this.baseService.post(ApiUrl.WardManagement.OperationTheaterPatientMap.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<OperationTheaterPatientMap[]> {
    const apiUrl = ApiUrl.WardManagement.OperationTheaterPatientMap.all;
    return this.baseService.get<OperationTheaterPatientMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllByPatientId(patientId): Observable<OperationTheaterPatientMap[]> {
    const apiUrl = ApiUrl.WardManagement.OperationTheaterPatientMap.getByPatientBookingId + patientId;
    return this.baseService.get<OperationTheaterPatientMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllByPatientBookingId(patientId, bookingId): Observable<OperationTheaterPatientMap[]> {
    const apiUrl = ApiUrl.WardManagement.OperationTheaterPatientMap.getByPatientBookingId + patientId + '/' + bookingId;
    return this.baseService.get<OperationTheaterPatientMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<OperationTheaterPatientMap> {
    const url = ApiUrl.WardManagement.OperationTheaterPatientMap.get.replace('{id}', id);
    return this.baseService.get<OperationTheaterPatientMap>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.WardManagement.OperationTheaterPatientMap.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Operation Theater Map', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewOperationTheaterPatientMaps?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
