import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, concatMap, map } from 'rxjs/operators';
import { from, Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
@Injectable()
export class HospitalBedService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  saveBeds(beds: Bed[]) {
    return from(beds).pipe(concatMap(bed => this.save(bed)));
  }
  save(data: Bed) {
    return this.baseService.post(ApiUrl.WardManagement.Bed.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  UpdateBedOccupancy(bedId: number, isOccupied: boolean) {
    const apiUrl = ApiUrl.WardManagement.Bed.updateBedOccupancy;
    const payload = { bedId: bedId, isOccupied: isOccupied };
    return this.baseService.patch(apiUrl, payload).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAllByWardId(wardId: number): Observable<Bed[]> {
    const apiUrl = ApiUrl.WardManagement.Bed.allByWardId + wardId;
    return this.baseService.get<Bed[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAll(): Observable<Bed[]> {
    const apiUrl = ApiUrl.WardManagement.Bed.all;
    return this.baseService.get<Bed[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<Bed> {
    const url = ApiUrl.WardManagement.Bed.get.replace('{id}', id);
    return this.baseService.get<Bed>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.WardManagement.Bed.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Hospital Bed', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewHospitalBeds;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
