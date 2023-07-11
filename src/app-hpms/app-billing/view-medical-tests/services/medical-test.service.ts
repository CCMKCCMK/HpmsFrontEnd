import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';

import { LabMedicalTests } from '../model/lab-medical-tests';
import { MedicalTestConstants } from '../constants/medical-test-constants';
import { Observable, of } from 'rxjs';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { DataCacheHelper } from '@shared/services/data-cache-helper';

@Injectable({ providedIn: 'root' })
export class MedicalTestService extends DataCacheHelper {
  private _labTestDropdown: InvoiceDropDown[] = [];
  private _labTests: LabMedicalTests[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {
    super();
  }
  saveMedicalTest(data: LabMedicalTests) {
    return this.baseService.post(ApiUrl.saveMedicalTest, data).pipe(
      tap(testId => {
        this.updateTestToCache(data, testId);
        this.snackBarService.successNotification('Medical Test', MedicalTestConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.saveError);
      })
    );
  }
  loadAllMedicalTest(): Observable<LabMedicalTests[]> {
    if (this._labTests?.length > 0) {
      return of(this._labTests);
    }
    return this.baseService.get<LabMedicalTests[]>(ApiUrl.getAllMedicalTest).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.listError);
      })
    );
  }

  loadAllMedicalTestDdl(): Observable<InvoiceDropDown[]> {
    if (this._labTestDropdown?.length > 0) {
      return of(this._labTestDropdown);
    }
    return this.baseService.get<InvoiceDropDown[]>(ApiUrl.getTestDropDowns).pipe(
      tap(response => (this._labTestDropdown = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.listError);
      })
    );
  }
  deleteMedicalTest(id) {
    return this.baseService.delete(ApiUrl.deleteMedicalTest + id).pipe(
      map(response => {
        this.removeTestFromCache(id);
        this.snackBarService.successNotification('Medical Test', MedicalTestConstants.message.success.deleteMessage);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.deleteError);
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  private updateTestToCache(data: LabMedicalTests, testId: any) {
    this._labTestDropdown = this.updateItemToCache({
      itemList: this._labTestDropdown,
      item: {
        id: testId,
        text: data.displayName,
        displayName: data.displayName,
        sellingPrice: data.sellingPrice
      },
      filtetColumn: 'id',
      filterValue: testId
    });
    this._labTests = this.updateItemToCache({
      itemList: this._labTests,
      item: data,
      filtetColumn: 'testId',
      filterValue: testId
    });
  }
  private removeTestFromCache(testId: any) {
    this._labTestDropdown = this.updateItemToCache({
      itemList: this._labTestDropdown,
      filtetColumn: 'id',
      filterValue: testId
    });
    this._labTests = this.updateItemToCache({
      itemList: this._labTests,
      filtetColumn: 'testId',
      filterValue: testId
    });
  }
}
