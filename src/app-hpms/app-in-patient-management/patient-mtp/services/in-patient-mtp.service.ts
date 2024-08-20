import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { Mtp } from '../model/mtp.model';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
@Injectable({ providedIn: 'root' })
export class InPatientMtpService {
  private _data: Mtp;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: Mtp) {
    return this.baseService.post(ApiUrl.InPatient.PatientMtp.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('MTP', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(queryFilterAttribute: QueryFilterAttribute, filterValue: string): Observable<Mtp[]> {
    const url = ApiUrl.InPatient.PatientMtp.all.replace('{filterBy}', queryFilterAttribute.toString()) + filterValue;
    return this.baseService.get<Mtp[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<Mtp> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.InPatient.PatientMtp.get + id;
    return this.baseService.get<Mtp>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.InPatient.PatientMtp.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('MTP', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.inPatientAppGridSettings).pipe(
      map((response: any) => {
        return response?.viewInPatientMtp.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getExcelConfig(columns: GridColumns[], data: any[], title = ''): ExcelConfig {
    const excelConfig: ExcelConfig = <ExcelConfig>{};
    const displayHeaders = columns.map(a => a.displayName);
    const headerKeys = columns.map(a => a.name);
    const excelRows = [];
    data.forEach(item => {
      const excelData = [];
      headerKeys.forEach(hdr => {
        excelData.push(item[hdr]);
      });
      excelRows.push(excelData);
    });
    excelConfig.header = displayHeaders;
    excelConfig.data = excelRows;
    excelConfig.title = [title || 'View Patient MTP'];
    excelConfig.fileNameWithoutExtension = 'PatientMtp';
    excelConfig.sheetName = 'MTP Report';
    return excelConfig;
  }
}
