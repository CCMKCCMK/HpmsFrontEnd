import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { MedicalTestService } from 'app-hpms/app-hospital/view-medical-tests/services/medical-test.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { LaboratoryBillTemplate } from '../laboratory-bill-template/model/laboratory-bill-template';
import { LaboratoryBillTemplateConstants } from '../constants/laboratory-bill-template-constants';
import { LaboratoryBillTemplateDetail } from '../laboratory-bill-template/model/laboratory-bill-template-detail';

@Injectable()
export class LaboratoryTemplateBillsService {
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private medicalTestService: MedicalTestService
  ) {}
  save(laboratoryBilling: LaboratoryBillTemplate) {
    return this.baseService.post(ApiUrl.LaboratoryBillTemplateManagement.LaboratoryBillTemplate.save, laboratoryBilling).pipe(
      map(() => {
        this.snackBarService.successNotification('Laboratory Bill Template', LaboratoryBillTemplateConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillTemplateConstants.message.error.saveError);
      })
    );
  }
  loadDetailedItem(id): Observable<LaboratoryBillTemplateDetail[]> {
    const url = ApiUrl.LaboratoryBillTemplateManagement.LaboratoryBillTemplateDetails.all + QueryFilterAttribute.id + '/' + id + '?value=';
    return this.baseService.get<LaboratoryBillTemplateDetail[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillTemplateConstants.message.error.listError);
      })
    );
  }
  loadLaboratoryBills(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<LaboratoryBillTemplate[]> {
    return this.baseService
      .get<LaboratoryBillTemplate[]>(
        ApiUrl.LaboratoryBillTemplateManagement.LaboratoryBillTemplate.all + queryFilterAttribute + '/' + filterValue
      )
      .pipe(
        catchError(err => {
          return this.helperService.catchHttpError(err, LaboratoryBillTemplateConstants.message.error.noRecordsFound);
        })
      );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.LaboratoryBillTemplateManagement.LaboratoryBillTemplate.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Laboratory Bill Template', LaboratoryBillTemplateConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillTemplateConstants.message.error.deleteError);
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
  loadAllMedicalTestDdl() {
    return this.medicalTestService.loadAllMedicalTestDdl();
  }
}
