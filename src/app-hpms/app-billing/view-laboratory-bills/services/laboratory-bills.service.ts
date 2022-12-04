import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { LaboratoryBillsConstants } from '../constants/laboratory-bills-constants';
import { LaboratoryBilling, LaboratoryBillingDetails } from '../model/laboratory-billing';
import { Observable } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { MedicalTestService } from 'app-hpms/app-billing/view-medical-tests/services/medical-test.service';

@Injectable({ providedIn: 'root' })
export class LaboratoryBillsService {
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private medicalTestService: MedicalTestService
  ) {}
  save(laboratoryBilling: LaboratoryBilling) {
    return this.baseService.post(ApiUrl.saveLaboratoryBill, laboratoryBilling).pipe(
      map(() => {
        this.snackBarService.successNotification('Laboratory Bill', LaboratoryBillsConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillsConstants.message.error.saveError);
      })
    );
  }
  loadDetailedItem(id): Observable<LaboratoryBillingDetails[]> {
    const url = ApiUrl.getAllLaborotaryBillDetails + QueryFilterAttribute.billId + '/' + id + '?value=';
    return this.baseService.get<LaboratoryBillingDetails[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillsConstants.message.error.listError);
      })
    );
  }
  loadLaboratoryBillByTemplateId(templateId) {
    return this.baseService.get<LaboratoryBilling>(ApiUrl.getLaboratoryBillFromBillTemplate + templateId).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillsConstants.message.error.noRecordsFound);
      })
    );
  }
  loadLaboratoryBills(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<LaboratoryBilling[]> {
    return this.baseService.get<LaboratoryBilling[]>(ApiUrl.getAllLaborotaryBill + queryFilterAttribute + '/' + filterValue).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillsConstants.message.error.noRecordsFound);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.deleteDrug + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Laboratory Bill', LaboratoryBillsConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, LaboratoryBillsConstants.message.error.deleteError);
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
  loadAllMedicalTestDdl() {
    return this.medicalTestService.loadAllMedicalTestDdl();
  }
}
