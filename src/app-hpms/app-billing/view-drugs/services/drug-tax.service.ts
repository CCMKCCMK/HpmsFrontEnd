import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { DrugsConstants } from '../constants/drugs-constants';
import { DrugTax } from '../drugs/model/drug-tax.model';
import { of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DrugTaxService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DrugTax) {
    return this.baseService.post(ApiUrl.Drugs.drugTax.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Tax', DrugsConstants.message.success.drugTaxSavedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugTaxSaveError);
      })
    );
  }
  getAll(drugId: number) {
    const url = ApiUrl.Drugs.drugTax.getAll.replace('{id}', drugId.toString());
    return this.baseService.get<DrugTax[]>(url).pipe(
      catchError(err => {
        return of([]);
      })
    );
  }
  delete(drugTaxId) {
    const url = ApiUrl.Drugs.drugTax.delete.replace('{id}', drugTaxId);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Tax', DrugsConstants.message.success.drugTaxDeleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugTaxDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].vewDrugTax.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
