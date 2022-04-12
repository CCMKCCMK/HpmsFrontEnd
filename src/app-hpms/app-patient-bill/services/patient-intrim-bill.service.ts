import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PatientIntrimBillReport } from '../model/patient-intrim-bill-report.mpdel';
@Injectable()
export class PatientIntrimBillService {
  private datas: PatientIntrimBill[];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: PatientIntrimBill) {
    return this.baseService.post(ApiUrl.PatientBills.intrimBills.save, data).pipe(
      map(() => {
        this.datas = undefined;
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(patientId: number, bookingDate: string): Observable<PatientIntrimBill[]> {
    const apiUrl = ApiUrl.PatientBills.intrimBills.getAll + patientId.toString() + '/' + bookingDate;
    return this.baseService.get<PatientIntrimBill[]>(apiUrl).pipe(
      tap(response => (this.datas = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getIntrimBillReport(bookingDate: string): Observable<PatientIntrimBillReport[]> {
    const apiUrl = ApiUrl.PatientBills.intrimBills.billReport + bookingDate;
    return this.baseService.get<PatientIntrimBillReport[]>(apiUrl).pipe(
      tap(response => (this.datas = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<PatientIntrimBill> {
    const url = ApiUrl.PatientBills.intrimBills.get.replace('{id}', id);
    return this.baseService.get<PatientIntrimBill>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientBills.intrimBills.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Bill Entity Type', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }

  getReportGridSettings() {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response?.patientIntrimBillReport;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
