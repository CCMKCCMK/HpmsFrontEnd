import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, concatMap, map, tap } from 'rxjs/operators';
import { from, Observable, of } from 'rxjs';
import { PatientCaseSheet } from '../models/patient-case-sheet.model';
import { PatientCaseSheetConstant } from '../constants/patient-case-sheet.constant';
import { FileHelperService } from '@shared/services/file-helper.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
@Injectable()
export class PatientCaseSheetService {
  private _data: PatientCaseSheet;
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fileHelperService: FileHelperService
  ) {}
  save(data: PatientCaseSheet) {
    return this.baseService.post(ApiUrl.PatientManagement.CaseSheet.save, data).pipe(
      map(caseSheetId => {
        this._data = data;
        this.snackBarService.successNotification('Case Sheet', PatientCaseSheetConstant.message.success.saveCaseSheet);
        return caseSheetId;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.saveCaseSheetError);
      })
    );
  }
  saveMultipleCaseSheets(datas: PatientCaseSheet[]): Observable<any> {
    let savedItemCount = 0;
    return from(datas).pipe(
      concatMap(item => this.baseService.post(ApiUrl.PatientManagement.CaseSheet.save, item)),
      tap(() => {
        savedItemCount++;
      }),
      map(caseSheetId => {
        if (savedItemCount === datas?.length) {
          this.snackBarService.successNotification('Case Sheet', PatientCaseSheetConstant.message.success.saveCaseSheet);
        }
        return caseSheetId;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.saveCaseSheetError);
      })
    );
  }
  getAll(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<PatientCaseSheet[]> {
    const apiUrl = ApiUrl.PatientManagement.CaseSheet.all + queryFilterAttribute + '/' + filterValue;
    return this.baseService.get<PatientCaseSheet[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.allCaseSheetFetchError);
      })
    );
  }
  get(id): Observable<PatientCaseSheet> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.PatientManagement.CaseSheet.get + id;
    return this.baseService.get<PatientCaseSheet>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.allCaseSheetFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientManagement.CaseSheet.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Case Sheet', PatientCaseSheetConstant.message.success.caseSheetDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.caseSheetDeleteError);
      })
    );
  }

  get genders() {
    return this.helperService.getGenderList();
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.patientGridSettings).pipe(
      map((response: any) => {
        return response?.viewCaseSheet.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  download(filePath: string) {
    this.fileHelperService.downloadFile(ApiUrl.Files.Download, filePath);
  }
}
