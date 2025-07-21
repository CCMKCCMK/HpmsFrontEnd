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
  getTimeSlots(): string[] {
    return [
      '12:00 AM',
      '12:30 AM',
      '01:00 AM',
      '01:30 AM',
      '02:00 AM',
      '02:30 AM',
      '03:00 AM',
      '03:30 AM',
      '04:00 AM',
      '04:30 AM',
      '05:00 AM',
      '05:30 AM',
      '06:00 AM',
      '06:30 AM',
      '07:00 AM',
      '07:30 AM',
      '08:00 AM',
      '08:30 AM',
      '09:00 AM',
      '09:30 AM',
      '10:00 AM',
      '10:30 AM',
      '11:00 AM',
      '11:30 AM',
      '12:00 PM',
      '12:30 PM',
      '01:00 PM',
      '01:30 PM',
      '02:00 PM',
      '02:30 PM',
      '03:00 PM',
      '03:30 PM',
      '04:00 PM',
      '04:30 PM',
      '05:00 PM',
      '05:30 PM',
      '06:00 PM',
      '06:30 PM',
      '07:00 PM',
      '07:30 PM',
      '08:00 PM',
      '08:30 PM',
      '09:00 PM',
      '09:30 PM',
      '10:00 PM',
      '10:30 PM',
      '11:00 PM',
      '11:30 PM'
    ];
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
