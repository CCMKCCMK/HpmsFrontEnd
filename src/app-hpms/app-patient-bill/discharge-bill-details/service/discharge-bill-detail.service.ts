import { Injectable } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { ExcelConfig } from '@shared/models/excel.config.model';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { DischargeBillDetails } from '../model/discharge-bill-details.model';

@Injectable({
  providedIn: 'root'
})
export class DischargeBillDetailService {
  constructor(
    private formBuilder: UntypedFormBuilder,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  save(data: DischargeBillDetails) {
    return this.baseService.post(ApiUrl.PatientBills.dischargeBillDetails.save, data).pipe(
      map(response => {
        //  this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }

  getAll(detailId: number): Observable<DischargeBillDetails[]> {
    const apiUrl = ApiUrl.PatientBills.dischargeBillDetails.getAll + detailId;
    return this.baseService.get<DischargeBillDetails[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<DischargeBillDetails> {
    const url = ApiUrl.PatientBills.dischargeBillDetails.get.replace('{id}', id);
    return this.baseService.get<DischargeBillDetails>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientBills.dischargeBillDetails.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Delete', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response?.patientDischargeBill;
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
    excelConfig.title = [title || 'View Patient Discharge Bill'];
    excelConfig.fileNameWithoutExtension = 'Patient Discharge Bill';
    excelConfig.sheetName = 'Discharge Bill';
    return excelConfig;
  }
}
