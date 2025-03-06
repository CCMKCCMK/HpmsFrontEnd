import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { InPatientSchedule } from 'app-hpms/app-in-patient-management/model/in-patient-schedule.model';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { NotifyOutPatientSchedule } from 'app-hpms/app-in-patient-management/model/notify-out-patient-schedule';
@Injectable({ providedIn: 'root' })
export class InPatientScheduleService {
  private _data: InPatientSchedule;
  constructor(
    private baseService: BaseService,
    private adminDashboardService: AdminDashboardService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  save(data: InPatientSchedule) {
    return this.baseService.post(ApiUrl.InPatient.InPatientSchedule.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Save', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(patientId: number, bookingId: number): Observable<InPatientSchedule[]> {
    const url = `${ApiUrl.InPatient.InPatientSchedule.all}/${patientId}/${bookingId}`;
    return this.baseService.get<InPatientSchedule[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<InPatientSchedule> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.InPatient.InPatientSchedule.get + id;
    return this.baseService.get<InPatientSchedule>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.InPatient.InPatientSchedule.delete + id;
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
        return response?.viewInPatientSchedule.columnConfig;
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
