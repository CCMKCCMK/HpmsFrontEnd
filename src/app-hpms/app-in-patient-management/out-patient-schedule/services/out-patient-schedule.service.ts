import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { OutPatientSchedule } from '../model/out-patient-schedule.model';
import { NotifyOutPatientSchedule } from 'app-hpms/app-in-patient-management/model/notify-out-patient-schedule';
@Injectable()
export class OutPatientScheduleService {
  private _data: OutPatientSchedule;
  constructor(
    private baseService: BaseService,
    private adminDashboardService: AdminDashboardService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  save(data: OutPatientSchedule) {
    return this.baseService.post(ApiUrl.InPatient.OutPatientSchedule.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Save', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(patientId: number, bookingId: number): Observable<OutPatientSchedule[]> {
    const url = `${ApiUrl.InPatient.OutPatientSchedule.all}/${patientId}/${bookingId}`;
    return this.baseService.get<OutPatientSchedule[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllOutPatientForDashboard(date: string, filterRange: number): Observable<NotifyOutPatientSchedule[]> {
    const url = `${ApiUrl.InPatient.OutPatientSchedule.notifyOpSchedule}${date}&filterRange=${filterRange?.toString()}`;
    return this.baseService.get<NotifyOutPatientSchedule[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<OutPatientSchedule> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.InPatient.OutPatientSchedule.get + id;
    return this.baseService.get<OutPatientSchedule>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.InPatient.OutPatientSchedule.delete + id;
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
    return this.baseService.getJson(ApiUrl.inPatientAppGridSettings).pipe(
      map((response: any) => {
        return response?.viewOutPatientSchedule.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.gridSettingsError);
      })
    );
  }
  getAllDisease() {
    return this.adminDashboardService.getDiseases();
  }
}
