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
import { DrugsDropDown } from '../drugs/model/drugs-drop-down-model';
import { FieldHelperService } from '@shared/services/field-helper.service';
@Injectable({ providedIn: 'root' })
export class DrugsService {
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fieldHelperService: FieldHelperService
  ) {}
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
  loadDrugsDdl(): Observable<DrugsDropDown[]> {
    return this.baseService.get<Drugs[]>(ApiUrl.getDrugsDropDown).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, DrugsConstants.message.error.drugListError);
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
}
