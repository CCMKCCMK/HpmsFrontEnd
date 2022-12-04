import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { of, Observable } from 'rxjs';
import { LabTax } from '../model/lab-tax.model';
import { MedicalTestConstants } from '../constants/medical-test-constants';

@Injectable({ providedIn: 'root' })
export class LabTaxService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: LabTax) {
    return this.baseService.post(ApiUrl.Lab.labTax.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Tax', MedicalTestConstants.message.success.labTaxSavedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.alreaydLabTaxMappedError);
      })
    );
  }
  getAll(testId: number): Observable<LabTax[]> {
    const id = testId ? testId.toString() : '0';
    const url = ApiUrl.Lab.labTax.getAll.replace('{id}', id);
    return this.baseService.get<LabTax[]>(url).pipe(
      catchError(err => {
        return of([]);
      })
    );
  }
  delete(drugTaxId) {
    const url = ApiUrl.Lab.labTax.delete.replace('{id}', drugTaxId);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Tax', MedicalTestConstants.message.success.labTaxDeleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.labTaxDeleteError);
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
