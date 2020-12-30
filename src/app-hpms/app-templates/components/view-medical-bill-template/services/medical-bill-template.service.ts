import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { MedicalBillTemplate } from '../medical-bill-template/model/medical-bill-template';
import { MedicalBillTemplateConstants } from '../constants/medical-bill-template-constants';
import { MedicalBillTemplateDetail } from '../medical-bill-template/model/medical-bill-template-detail';

@Injectable()
export class MedicalBillTemplateService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(MedicalBillTemplate: MedicalBillTemplate) {
    return this.baseService.post(ApiUrl.MedicalBillTemplateManagement.MedicalBillTemplate.save, MedicalBillTemplate).pipe(
      map(() => {
        this.snackBarService.successNotification('Medical Bill Template', MedicalBillTemplateConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillTemplateConstants.message.error.saveError);
      })
    );
  }

  loadDetailedItem(id): Observable<MedicalBillTemplateDetail[]> {
    const url = ApiUrl.MedicalBillTemplateManagement.MedicalBillTemplateDetails.all + QueryFilterAttribute.id + '/' + id + '?value=';
    return this.baseService.get<MedicalBillTemplateDetail[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillTemplateConstants.message.error.listError);
      })
    );
  }
  loadMedicalBills(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<MedicalBillTemplate[]> {
    return this.baseService
      .get<MedicalBillTemplate[]>(ApiUrl.MedicalBillTemplateManagement.MedicalBillTemplate.all + queryFilterAttribute + '/' + filterValue)
      .pipe(
        catchError(err => {
          return this.helperService.catchHttpError(err, MedicalBillTemplateConstants.message.error.noRecordsFound);
        })
      );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.MedicalBillTemplateManagement.MedicalBillTemplate.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Medical Bill Template', MedicalBillTemplateConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillTemplateConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson<any>(ApiUrl.templateGridSettings).pipe(
      map(response => {
        return response && response.labAndMedicalBillTemplate ? response.labAndMedicalBillTemplate?.columnConfig : [];
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
