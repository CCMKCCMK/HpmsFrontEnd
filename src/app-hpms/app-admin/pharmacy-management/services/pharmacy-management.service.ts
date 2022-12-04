import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { PharmacyManagementConstant } from '../constants/pharmacy-management.constant';
import { PharmacyRegistration } from '../model/pharmacy-registration.model';

@Injectable({ providedIn: 'root' })
export class PharmacyManagementService {
  private _data: PharmacyRegistration;
  private pharmacyRegistration: PharmacyRegistration[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: PharmacyRegistration) {
    return this.baseService.post(ApiUrl.Pharmacy.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Pharmacy', PharmacyManagementConstant.message.success.savePharmacyDetails);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PharmacyManagementConstant.message.error.savePharmacyDetailsError);
      })
    );
  }
  getAll(): Observable<PharmacyRegistration[]> {
    if (this.pharmacyRegistration && this.pharmacyRegistration.length > 0) {
      return of(this.pharmacyRegistration);
    }
    return this.baseService.get<PharmacyRegistration[]>(ApiUrl.Pharmacy.getAll).pipe(
      tap(data => (this.pharmacyRegistration = data)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PharmacyManagementConstant.message.error.allPharmacyFetchError);
      })
    );
  }
  get(id): Observable<PharmacyRegistration> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Pharmacy.get.replace('{id}', id);
    return this.baseService.get<PharmacyRegistration>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PharmacyManagementConstant.message.error.allPharmacyFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Pharmacy.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Pharmacy', PharmacyManagementConstant.message.success.pharmacyDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PharmacyManagementConstant.message.error.pharmacyDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewPharmacy.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
