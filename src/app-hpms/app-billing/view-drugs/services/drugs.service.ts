import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Drugs } from '../drugs/model/drugs';
import { catchError, map, tap } from 'rxjs/operators';
import { DrugsConstants } from '../constants/drugs-constants';
import { Observable, of } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { PrescriptionDrugs } from 'app-hpms/commons/model/prescription-drugs.model';
import { DataCacheHelper } from '@shared/services/data-cache-helper';
@Injectable({ providedIn: 'root' })
export class DrugsService extends DataCacheHelper {
  private _pharmacyDrugsDdl: InvoiceDropDown[] = [];
  private _medicineList: InvoiceDropDown[] = [];
  private _medicineMasterList: InvoiceDropDown[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {
    super();
  }
  saveDrugs(drug: Drugs) {
    return this.baseService.post(ApiUrl.saveDrugs, drug).pipe(
      tap(drugId => {
        const text = drug?.drugName + ' at Rack# ' + drug?.rackNumber + ' Expires ' + drug?.expiryDate;
        this._pharmacyDrugsDdl = this.updateItemToCache({
          itemList: this._pharmacyDrugsDdl,
          item: {
            id: drugId,
            text: text,
            displayName: drug.drugName,
            sellingPrice: drug.sellingPrice
          },
          filtetColumn: 'id',
          filterValue: drugId
        });
        this.snackBarService.successNotification('Drug', DrugsConstants.message.success.drugsSavedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugsSaveError);
      })
    );
  }
  updateMedicineStock(drugId: number, newQuantity: number) {
    let url = ApiUrl.updateDrugQuantity;
    return this.baseService.put(url, { drugId: drugId, transferQuantity: newQuantity });
  }
  loadDrugs(queryFilterAttribute: QueryFilterAttribute, filterValue?: string): Observable<Drugs[]> {
    if (!filterValue) {
      filterValue = '';
    }
    return this.baseService.get<Drugs[]>(ApiUrl.getAllDrugs + queryFilterAttribute + '?value=' + filterValue).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }
  loadMedicineById(id: number): Observable<Drugs> {
    if (id === 0) {
      return of(<Drugs>{});
    }
    return this.baseService.get<Drugs>(ApiUrl.getDrug + id).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }
  loadMedicinesFromMaster(): Observable<InvoiceDropDown[]> {
    if (this._medicineMasterList?.length > 0) {
      return of(this._medicineMasterList);
    }
    return this.baseService.get<InvoiceDropDown[]>(ApiUrl.MedicineList.all + true).pipe(
      tap(response => (this._medicineMasterList = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }
  loadMedicines(loadFromMaster?: boolean): Observable<InvoiceDropDown[]> {
    if (this._medicineList?.length > 0) {
      return of(this._medicineList);
    }
    return this.baseService.get<InvoiceDropDown[]>(ApiUrl.MedicineList.all + loadFromMaster).pipe(
      tap(response => (this._medicineList = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }
  loadDrugsDdl(): Observable<InvoiceDropDown[]> {
    if (this._pharmacyDrugsDdl?.length > 0) {
      return of(this._pharmacyDrugsDdl);
    }
    return this.baseService.get<InvoiceDropDown[]>(ApiUrl.getDrugsDropDown).pipe(
      tap(response => (this._pharmacyDrugsDdl = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }
  loadDrugsByIds(drugIds: number[]): Observable<InvoiceDropDown[]> {
    const prescriptionDrugs: PrescriptionDrugs = { drugIds: drugIds };
    return this.baseService.post(ApiUrl.getDrugsByPrescription, prescriptionDrugs).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }

  validateAddNewDrug(drugId: number, medicineCount: number): Observable<InvoiceDropDown[]> {
    const url = ApiUrl.validateAddNewDrug + drugId + '/' + medicineCount;
    return this.baseService.get(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.validationError);
      })
    );
  }
  deleteDrug(drugId) {
    return this.baseService.delete(ApiUrl.deleteDrug + drugId).pipe(
      map(response => {
        this._pharmacyDrugsDdl = this.removeItemFromCache({
          itemList: this._pharmacyDrugsDdl,
          filtetColumn: 'id',
          filterValue: drugId
        });
        this.snackBarService.successNotification('Drug', DrugsConstants.message.success.drugDeleteMessage);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugDeleteError);
      })
    );
  }

  getGridSettings(): Observable<any> {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  displayErrorNotification(title, body) {
    this.snackBarService.errorNotification(title, body);
  }
}
