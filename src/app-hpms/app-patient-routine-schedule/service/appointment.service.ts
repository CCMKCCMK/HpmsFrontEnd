import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Observable, of } from 'rxjs';
import { Appointment } from '../model/appointment';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
@Injectable()
export class AppointmentService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: Appointment) {
    return this.baseService.post(ApiUrl.AppointmentScheduler.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Appointment', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id: number): Observable<Appointment> {
    if (id === 0) {
      return of(<Appointment>{});
    }
    const url = ApiUrl.AppointmentScheduler.get + id;
    return this.baseService.get<Appointment>(url);
  }
  all(filterValue?: string): Observable<any> {
    const url = ApiUrl.AppointmentScheduler.getAll + filterValue;
    return this.baseService.get<Appointment[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.AppointmentScheduler.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Appointment', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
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
