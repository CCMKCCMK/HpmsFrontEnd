import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { VendorDetails } from '../model/vendor-details.model';
import { VendorManagementConstant } from '../constants/vendor-management.constant';
import { SelectModel } from 'app-hpms/commons/model/select.model';

@Injectable()
export class VendorManagementService {
  private _data: VendorDetails;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: VendorDetails) {
    return this.baseService.post(ApiUrl.Vendor.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Vendor', VendorManagementConstant.message.success.saveVendorDetails);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, VendorManagementConstant.message.error.saveVendorDetailsError);
      })
    );
  }
  getAll(): Observable<VendorDetails[]> {
    return this.baseService.get<VendorDetails[]>(ApiUrl.Vendor.getAll).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, VendorManagementConstant.message.error.allVendorFetchError);
      })
    );
  }
  getVendorList(): Observable<SelectModel[]> {
    return this.baseService.get<SelectModel[]>(ApiUrl.Vendor.selectList).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, VendorManagementConstant.message.error.allVendorFetchError);
      })
    );
  }
  get(id): Observable<VendorDetails> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Vendor.get.replace('{id}', id);
    return this.baseService.get<VendorDetails>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, VendorManagementConstant.message.error.allVendorFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Vendor.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Vendor', VendorManagementConstant.message.success.vendorDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, VendorManagementConstant.message.error.vendorDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(resposne => {
        return resposne[0].viewVendor.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
