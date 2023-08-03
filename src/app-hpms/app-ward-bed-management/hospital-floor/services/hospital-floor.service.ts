import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { HospitalFloor } from 'app-hpms/app-ward-bed-management/model/hospital-floor.model';
@Injectable()
export class HospitalFloorService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: HospitalFloor) {
    return this.baseService.post(ApiUrl.WardManagement.HospitalFloor.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }

  getAll(): Observable<HospitalFloor[]> {
    const apiUrl = ApiUrl.WardManagement.HospitalFloor.all;
    return this.baseService.get<HospitalFloor[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAllByBlockName(blockName: String): Observable<HospitalFloor[]> {
    const apiUrl = ApiUrl.WardManagement.HospitalFloor.allByBlockName + blockName;
    return this.baseService.get<HospitalFloor[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAllByBlockId(blockId: number): Observable<HospitalFloor[]> {
    const apiUrl = ApiUrl.WardManagement.HospitalFloor.allByBlockId + blockId;
    return this.baseService.get<HospitalFloor[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<HospitalFloor> {
    const url = ApiUrl.WardManagement.HospitalFloor.get.replace('{id}', id);
    return this.baseService.get<HospitalFloor>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.WardManagement.HospitalFloor.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Hospital Floor', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewHospitalFloor?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
