import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { HospitalLicense } from '../models/hospital-license.model';
import { LicenseRegistrationConstant } from '../constants/license-registration.constant';
import { FileHelperService } from '@shared/services/file-helper.service';
@Injectable()
export class LicenseRegistrationService {
  private _data: HospitalLicense;
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fileHelperService: FileHelperService
  ) {}
  save(data: HospitalLicense) {
    return this.baseService.post(ApiUrl.Inventory.LicenseRegistration.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('License', LicenseRegistrationConstant.message.success.saveLicense);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LicenseRegistrationConstant.message.error.saveLicenseError);
      })
    );
  }
  getAll(): Observable<HospitalLicense[]> {
    return this.baseService.get<HospitalLicense[]>(ApiUrl.Inventory.LicenseRegistration.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, LicenseRegistrationConstant.message.error.allLicenseFetchError);
      })
    );
  }
  get(id): Observable<HospitalLicense> {
    if (id === 0) {
      return of(<HospitalLicense>{});
    }
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Inventory.LicenseRegistration.get + id;
    return this.baseService.get<HospitalLicense>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, LicenseRegistrationConstant.message.error.allLicenseFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Inventory.LicenseRegistration.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('License', LicenseRegistrationConstant.message.success.licenseDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LicenseRegistrationConstant.message.error.licenseDeleteError);
      })
    );
  }
  download(filePath: string) {
    this.fileHelperService.downloadFile(ApiUrl.Files.Download, filePath);
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.inventoryGridSettings).pipe(
      map((response: any) => {
        return response?.viewLicense.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
