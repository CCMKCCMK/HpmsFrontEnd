import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { TextEditorReportConstants } from '../constants/text-editor-report.constant';
import { RichTextReport } from '../model/rich-text-report.model';

@Injectable({ providedIn: 'root' })
export class TextEditorReportService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: RichTextReport) {
    return this.baseService.post(ApiUrl.HospitalReports.RichTextReport.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Report', TextEditorReportConstants.message.success.save);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportConstants.message.error.allFetchError);
      })
    );
  }
  get(id: number): Observable<RichTextReport> {
    if (id === 0) {
      return of(<RichTextReport>{});
    }
    const url = ApiUrl.HospitalReports.RichTextReport.get + id;
    return this.baseService.get<RichTextReport>(url);
  }
  all(queryFilterAttribute: QueryFilterAttribute, filterValue?: string): Observable<RichTextReport[]> {
    if (!filterValue) {
      filterValue = '';
    }
    const url = ApiUrl.HospitalReports.RichTextReport.getAll + queryFilterAttribute + '?value=' + filterValue;
    return this.baseService.get<RichTextReport[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportConstants.message.error.allFetchError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.HospitalReports.RichTextReport.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Report', TextEditorReportConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportConstants.message.error.deleteError);
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.reportGridSettings).pipe(
      map((response: any) => {
        return response?.textEditorReport;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
