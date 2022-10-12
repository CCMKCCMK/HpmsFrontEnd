import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { OperationTheater } from 'app-hpms/app-ward-bed-management/model/operation-theater.model';
@Injectable()
export class OperationTheaterService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: OperationTheater) {
    return this.baseService.post(ApiUrl.WardManagement.OperationTheater.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAllByFloorId(floorId: number): Observable<OperationTheater[]> {
    const apiUrl = ApiUrl.WardManagement.OperationTheater.allByFloorId + floorId;
    return this.baseService.get<OperationTheater[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAll(): Observable<OperationTheater[]> {
    const apiUrl = ApiUrl.WardManagement.OperationTheater.all;
    return this.baseService.get<OperationTheater[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<OperationTheater> {
    const url = ApiUrl.WardManagement.OperationTheater.get.replace('{id}', id);
    return this.baseService.get<OperationTheater>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.WardManagement.OperationTheater.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Operation Theater', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewOperationTheaters?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
