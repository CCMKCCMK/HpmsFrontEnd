import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { FileHelperService } from '@shared/services/file-helper.service';
import { PatientCaseSheetDetails } from 'app-hpms/app-case-sheets/models/patient-case-sheet-details.model';
import { PatientCaseSheetConstant } from 'app-hpms/app-case-sheets/constants/patient-case-sheet.constant';
@Injectable()
export class PatientCaseSheetDetailsService {
  private _data: PatientCaseSheetDetails;
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fileHelperService: FileHelperService
  ) {}
  save(data: PatientCaseSheetDetails) {
    return this.baseService.post(ApiUrl.PatientManagement.CaseSheetDetails.save, data).pipe(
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
  saveWithProgress(data: PatientCaseSheetDetails) {
    return this.baseService.postDataWithFile(ApiUrl.PatientManagement.CaseSheetDetails.saveByOpId, data).pipe(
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
  getAll(caseSheetId: number): Observable<PatientCaseSheetDetails[]> {
    const apiUrl = ApiUrl.PatientManagement.CaseSheetDetails.all + caseSheetId;
    return this.baseService
      .get<PatientCaseSheetDetails[]>(apiUrl)
      .pipe(catchError(err => this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.allCaseSheetFetchError)));
  }
  get(id): Observable<PatientCaseSheetDetails> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.PatientManagement.CaseSheetDetails.get + id;
    return this.baseService.get<PatientCaseSheetDetails>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.allCaseSheetFetchError);
      })
    );
  }
  getTotalUploadedSheets() {
    const url = ApiUrl.PatientManagement.CaseSheetDetails.getTotalUploadedSheets;
    return this.baseService.get<number>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.allCaseSheetFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientManagement.CaseSheetDetails.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Case Sheet', PatientCaseSheetConstant.message.success.caseSheetDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientCaseSheetConstant.message.error.caseSheetDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.patientGridSettings).pipe(
      map((response: any) => {
        return response?.viewCaseSheetDetails.columnConfig;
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
