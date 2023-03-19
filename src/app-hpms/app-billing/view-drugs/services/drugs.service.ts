import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Drugs } from '../drugs/model/drugs';
import { catchError, map, tap } from 'rxjs/operators';
import { DrugsConstants } from '../constants/drugs-constants';
import { Observable } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { PrescriptionDrugs } from 'app-hpms/commons/model/prescription-drugs.model';
@Injectable({ providedIn: 'root' })
export class DrugsService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  saveDrugs(drug: Drugs) {
    return this.baseService.post(ApiUrl.saveDrugs, drug).pipe(
      tap(() => {
        this.snackBarService.successNotification('Drug', DrugsConstants.message.success.drugsSavedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugsSaveError);
      })
    );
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
  loadMedicines(): Observable<InvoiceDropDown[]> {
    return this.baseService.get<InvoiceDropDown[]>(ApiUrl.MedicineList.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
      })
    );
  }
  loadDrugsDdl(): Observable<InvoiceDropDown[]> {
    return this.baseService.get<InvoiceDropDown[]>(ApiUrl.getDrugsDropDown).pipe(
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
      map(() => {
        this.snackBarService.successNotification('Drug', DrugsConstants.message.success.drugDeleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugDeleteError);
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
  displayErrorNotification(title, body) {
    this.snackBarService.errorNotification(title, body);
  }
}
