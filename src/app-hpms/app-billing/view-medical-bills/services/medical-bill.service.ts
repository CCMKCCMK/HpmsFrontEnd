import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, concatMap, tap } from 'rxjs/operators';
import { MedicalBillConstants } from '../constants/medical-bill-constants';
import { MedicalBilling, MedicalBillingDetails, ReturnMedicalBillModel } from '../model/medical-billing';
import { Observable, of } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Injectable({ providedIn: 'root' })
export class MedicalBillService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(medicalBilling: MedicalBilling): Observable<any> {
    return this.baseService.post(ApiUrl.saveMedicalBill, medicalBilling).pipe(
      concatMap(() => this.updateDrugOrder(medicalBilling.medicalBillingDetails)),
      map(() => {
        this.snackBarService.successNotification('Medical Bill', MedicalBillConstants.message.success.savedMessage);
        return of(true);
      }),
      catchError(err => {
        this.helperService.catchHttpError(err, MedicalBillConstants.message.error.saveError);
        return of(false);
      })
    );
  }

  updateMedicineStock(drugId: number, quantity: number, billDetailId: number, batchNumber: string) {
    let url = ApiUrl.returnMedicinesFromPatient;
    const payload = { drugId: drugId, quantity: quantity, billDetailId: billDetailId, batchNumber: batchNumber };
    return this.baseService.post(url, payload);
  }
  loadDetailsForReturns(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<ReturnMedicalBillModel[]> {
    const url = ApiUrl.medicalBillsForReturns + queryFilterAttribute + '/' + filterValue;
    return this.baseService.get<ReturnMedicalBillModel[]>(url);
  }
  loadDetailedItem(id): Observable<MedicalBillingDetails[]> {
    const url = ApiUrl.getAllMedicalBillDetail + QueryFilterAttribute.billId + '/' + id + '?value=';
    return this.baseService.get<MedicalBillingDetails[]>(url).pipe(
      tap(billDetails => {
        billDetails?.forEach(x => {
          x.totalAmount = x?.itemCost + x?.taxAmount;
        });
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillConstants.message.error.listError);
      })
    );
  }
  loadMedicalBills(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<MedicalBilling[]> {
    return this.baseService.get<MedicalBilling[]>(ApiUrl.getAllMedicalBill + queryFilterAttribute + '/' + filterValue).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillConstants.message.error.noRecordsFound);
      })
    );
  }
  loadMedicalBillByPrescription(id: any): Observable<MedicalBilling> {
    return this.baseService.get<MedicalBilling>(ApiUrl.getMedicalBillByPrescription + id).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillConstants.message.error.noRecordsFound);
      })
    );
  }
  loadMedicalBillByTemplateId(templateId) {
    return this.baseService.get<MedicalBilling>(ApiUrl.getMedicalBillFromBillTemplate + templateId).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillConstants.message.error.noRecordsFound);
      })
    );
  }
  private updateDrugOrder(medicalBillingDetails: MedicalBillingDetails[]) {
    return this.baseService.post(ApiUrl.updateDrugOrder, medicalBillingDetails);
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.deleteMedicalBill + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Medical Bill', MedicalBillConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalBillConstants.message.error.deleteError);
      })
    );
  }

  getBillReturnsGridSettings(): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response?.salesReportGrid;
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
