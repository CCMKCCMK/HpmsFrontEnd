import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { InPatientNurseMap } from 'app-hpms/app-in-patient-management/model/in-patient-nurse-map.model';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { UserRegistration } from 'app-hpms/app-admin/admin/user-registration/user-registration';
import { AppRoles } from 'app-hpms/constants/App.Enums';
@Injectable({ providedIn: 'root' })
export class PatientNurseMapService {
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private adminDashboardService: AdminDashboardService
  ) {}
  save(data: InPatientNurseMap) {
    return this.baseService.post(ApiUrl.InPatient.PatientNurseMap.save, data).pipe(
      map(response => {
        this.snackBarService.successNotification('Save Success', GlobalMessageConstants.message.success.saveSuccessFull);
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<InPatientNurseMap[]> {
    const apiUrl = ApiUrl.InPatient.PatientNurseMap.all;
    return this.baseService.get<InPatientNurseMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllByPatientId(patientId): Observable<InPatientNurseMap[]> {
    const apiUrl = ApiUrl.InPatient.PatientNurseMap.getByPatientBookingId + patientId;
    return this.baseService.get<InPatientNurseMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }

  getAllByPatientBookingId(patientId, bookingId): Observable<InPatientNurseMap[]> {
    const apiUrl = ApiUrl.InPatient.PatientNurseMap.getByPatientBookingId + patientId + '/' + bookingId;
    return this.baseService.get<InPatientNurseMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<InPatientNurseMap> {
    const url = ApiUrl.InPatient.PatientNurseMap.get.replace('{id}', id);
    return this.baseService.get<InPatientNurseMap>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.InPatient.PatientNurseMap.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Nurse Map', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }
  getNurses(): Observable<UserRegistration[]> {
    return this.adminDashboardService.getUsers().pipe(
      map(users => {
        const nurses = users.filter(x => x.roleName === AppRoles.StaffNurse);
        return nurses;
      })
    );
  }

  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewPatientNurseMaps?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
