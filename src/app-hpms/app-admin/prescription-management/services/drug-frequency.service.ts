import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';

import { Observable } from 'rxjs';
import { PrescriptionManagementConstants } from '../constants/prescription-management.constant';
import { DrugFrequency } from '../model/drug-frequency.model';

@Injectable({ providedIn: 'root' })
export class DrugFrequencyService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DrugFrequency) {
    return this.baseService.post(ApiUrl.PrescriptionMasterManagement.drugFrequency.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Drug Frequency', PrescriptionManagementConstants.message.success.saveDrugFrequency);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.saveDrugFrequencyError);
      })
    );
  }
  getAll(): Observable<DrugFrequency[]> {
    return this.baseService.get<DrugFrequency[]>(ApiUrl.PrescriptionMasterManagement.drugFrequency.getAll).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.allDrugFrequencysFetchError);
      })
    );
  }
  get(id): Observable<DrugFrequency> {
    const url = ApiUrl.PrescriptionMasterManagement.drugFrequency.get.replace('{id}', id);
    return this.baseService.get<DrugFrequency>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.allDrugFrequencysFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PrescriptionMasterManagement.drugFrequency.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Drug Frequency',
          PrescriptionManagementConstants.message.success.drugFrequencyDeleteSuccessFull
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.drugFrequencyDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(resposne => {
        return resposne[0].viewDrugFrequency.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
