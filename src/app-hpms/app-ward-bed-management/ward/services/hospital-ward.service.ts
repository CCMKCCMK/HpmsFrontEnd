import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { Ward } from 'app-hpms/app-ward-bed-management/model/ward.model';
@Injectable()
export class HospitalWardService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: Ward) {
    return this.baseService.post(ApiUrl.WardManagement.Ward.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAllByFloorId(floorId: number): Observable<Ward[]> {
    const apiUrl = ApiUrl.WardManagement.Ward.allByFloorId + floorId;
    return this.baseService.get<Ward[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAllByFloorName(floorName: string): Observable<Ward[]> {
    const apiUrl = ApiUrl.WardManagement.Ward.allByFloorName + floorName;
    return this.baseService.get<Ward[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAll(): Observable<Ward[]> {
    const apiUrl = ApiUrl.WardManagement.Ward.all;
    return this.baseService.get<Ward[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<Ward> {
    const url = ApiUrl.WardManagement.Ward.get.replace('{id}', id);
    return this.baseService.get<Ward>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.WardManagement.Ward.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Hospital Ward', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewHospitalWards?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
