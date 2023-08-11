import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { TextEditorReportTemplateConstants } from '../constants/text-editor-report-template.constant';
import { RichTextReportTemplate } from '../model/rich-text-report-template.model';

@Injectable({ providedIn: 'root' })
export class TextEditorReportTemplateService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: RichTextReportTemplate) {
    return this.baseService.post(ApiUrl.HospitalReports.RichTextReportTemplate.save, data).pipe(
      map(templateId => {
        this.snackBarService.successNotification('Report', TextEditorReportTemplateConstants.message.success.save);
        return templateId;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportTemplateConstants.message.error.allFetchError);
      })
    );
  }
  all(): Observable<RichTextReportTemplate[]> {
    const url = ApiUrl.HospitalReports.RichTextReportTemplate.getAll;
    return this.baseService.get<RichTextReportTemplate[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportTemplateConstants.message.error.allFetchError);
      })
    );
  }
  getHtmlStringById(id: number) {
    const url = ApiUrl.HospitalReports.RichTextReportTemplate.getReportHtmlString + id;
    return this.baseService.getHtml<string>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportTemplateConstants.message.error.allFetchError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.HospitalReports.RichTextReportTemplate.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Report', TextEditorReportTemplateConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, TextEditorReportTemplateConstants.message.error.deleteError);
      })
    );
  }
}
