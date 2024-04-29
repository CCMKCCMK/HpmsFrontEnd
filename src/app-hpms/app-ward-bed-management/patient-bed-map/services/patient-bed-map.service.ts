import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { PatientBedMap } from 'app-hpms/app-ward-bed-management/model/patient-bed-map.model';
@Injectable()
export class PatientBedMapService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: PatientBedMap) {
    return this.baseService.post(ApiUrl.WardManagement.PatientBedMap.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<PatientBedMap[]> {
    const apiUrl = ApiUrl.WardManagement.PatientBedMap.all;
    return this.baseService.get<PatientBedMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllByPatientId(patientId): Observable<PatientBedMap[]> {
    const apiUrl = ApiUrl.WardManagement.PatientBedMap.getByPatientBookingId + patientId;
    return this.baseService.get<PatientBedMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllByPatientBookingId(patientId, bookingId, dischargeDate: any): Observable<PatientBedMap[]> {
    const apiUrl =
      ApiUrl.WardManagement.PatientBedMap.getByPatientBookingId + patientId + '/' + bookingId + '?dischargeDate=' + dischargeDate;
    return this.baseService.get<PatientBedMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<PatientBedMap> {
    const url = ApiUrl.WardManagement.PatientBedMap.get.replace('{id}', id);
    return this.baseService.get<PatientBedMap>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.WardManagement.PatientBedMap.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Bed Map', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewPatientBedMaps?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
