import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';

import { Observable, of } from 'rxjs';
import { PrescriptionManagementConstants } from '../constants/prescription-management.constant';
import { DrugDosage } from '../model/drug-dosage.model';
import { DataCacheHelper } from '@shared/services/data-cache-helper';
@Injectable({ providedIn: 'root' })
export class DrugDosageService extends DataCacheHelper {
  private _itemList: DrugDosage[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {
    super();
  }
  save(data: DrugDosage) {
    return this.baseService.post(ApiUrl.HpmsMasterManagement.drugDosage.save, data).pipe(
      map(savedItemId => {
        this.updateDrugsToCache(data, savedItemId);
        this.snackBarService.successNotification('Drug Dosage', PrescriptionManagementConstants.message.success.saveDrugDosage);
        return savedItemId;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.saveDrugDosageError);
      })
    );
  }
  getAll(): Observable<DrugDosage[]> {
    if (this._itemList?.length > 0) {
      return of(this._itemList);
    }
    return this.baseService.get<DrugDosage[]>(ApiUrl.HpmsMasterManagement.drugDosage.getAll).pipe(
      tap(response => (this._itemList = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.allDrugDosagesFetchError);
      })
    );
  }
  get(id): Observable<DrugDosage> {
    const url = ApiUrl.HpmsMasterManagement.drugDosage.get.replace('{id}', id);
    return this.baseService.get<DrugDosage>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.allDrugDosagesFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.HpmsMasterManagement.drugDosage.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(data => {
        this._itemList = this.removeItemFromCache({ itemList: this._itemList, filtetColumn: 'dosageId', filterValue: id });
        this.snackBarService.successNotification(
          'Drug Dosage',
          PrescriptionManagementConstants.message.success.drugDosageDeleteSuccessFull
        );
        return data;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.drugDosageDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewDrugDosage.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  private updateDrugsToCache(data: DrugDosage, id: any) {
    this._itemList = this.updateItemToCache({
      itemList: this._itemList,
      item: data,
      filtetColumn: 'dosageId',
      filterValue: id
    });
  }
}
