import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';

import { Observable } from 'rxjs';
import { PrescriptionManagementConstants } from '../constants/prescription-management.constant';
import { DrugDosage } from '../model/drug-dosage.model';
@Injectable()
export class DrugDosageService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DrugDosage) {
    return this.baseService.post(ApiUrl.PrescriptionMasterManagement.drugDosage.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Drug Dosage', PrescriptionManagementConstants.message.success.saveDrugDosage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.saveDrugDosageError);
      })
    );
  }
  getAll(): Observable<DrugDosage[]> {
    return this.baseService.get<DrugDosage[]>(ApiUrl.PrescriptionMasterManagement.drugDosage.getAll).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.allDrugDosagesFetchError);
      })
    );
  }
  get(id): Observable<DrugDosage> {
    const url = ApiUrl.PrescriptionMasterManagement.drugDosage.get.replace('{id}', id);
    return this.baseService.get<DrugDosage>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.allDrugDosagesFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PrescriptionMasterManagement.drugDosage.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Drug Dosage',
          PrescriptionManagementConstants.message.success.drugDosageDeleteSuccessFull
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionManagementConstants.message.error.drugDosageDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(resposne => {
        return resposne[0].viewDrugDosage.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
