import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { InPatientMedicineSchedule } from 'app-hpms/app-in-patient-management/model/in-patient-medicine-schedule.model';
@Injectable({ providedIn: 'root' })
export class InPatientMedicineScheduleService {
  private _data: InPatientMedicineSchedule;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: InPatientMedicineSchedule) {
    return this.baseService.post(ApiUrl.InPatient.PatientMedicineSchedule.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Save', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAll(): Observable<InPatientMedicineSchedule[]> {
    const apiUrl = ApiUrl.InPatient.PatientMedicineSchedule.all;
    return this.baseService.get<InPatientMedicineSchedule[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getAllByPatientNurseMapId(patientNurseMapId: number): Observable<InPatientMedicineSchedule[]> {
    const url = `${ApiUrl.InPatient.PatientMedicineSchedule.allByPatientNurseMapId}/${patientNurseMapId}`;
    return this.baseService.get<InPatientMedicineSchedule[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<InPatientMedicineSchedule> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.InPatient.PatientMedicineSchedule.get + id;
    return this.baseService.get<InPatientMedicineSchedule>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.InPatient.PatientMedicineSchedule.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Delete', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }
}
