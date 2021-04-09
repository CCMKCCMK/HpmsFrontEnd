import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { PatientRegistration } from '../model/patient-registration.model';
import { PatientRegistrationConstants } from '../constant/patient-registration.constant';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';

@Injectable({ providedIn: 'root' })
export class PatientRegistrationService {
  private _patients: PatientRegistration[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: PatientRegistration) {
    this._patients = [];
    return this.baseService.post(ApiUrl.PatientManagement.Registration.save, data).pipe(
      tap(() => {
        this.snackBarService.successNotification('Patient', PatientRegistrationConstants.message.success.PatientRegistrationMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.savePatientRegistrationError);
      })
    );
  }
  getPatientList(): Observable<PatientDropdown[]> {
    return this.baseService.get<PatientDropdown[]>(ApiUrl.PatientManagement.Registration.getPatientList).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.loadPatientRegistrationError);
      })
    );
  }
  getAll(queryFilter?: QueryFilterAttribute, value?: string): Observable<PatientRegistration[]> {
    if (this._patients && this._patients.length > 0) {
      return of(this._patients);
    }
    const filter = queryFilter || QueryFilterAttribute.none;
    let url = ApiUrl.PatientManagement.Registration.getAll.replace('{filterBy}', filter.toString());
    url = url + value;
    return this.baseService.get<PatientRegistration[]>(url).pipe(
      tap(response => {
        if (queryFilter === QueryFilterAttribute.none) {
          this._patients = response;
        }
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.loadPatientRegistrationError);
      })
    );
  }
  get(id): Observable<PatientRegistration> {
    const url = ApiUrl.PatientManagement.Registration.get.replace('{id}', id);
    return this.baseService.get<PatientRegistration>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.loadPatientRegistrationError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientManagement.Registration.delete.replace('{id}', id);
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient', PatientRegistrationConstants.message.success.deletePatientRegistrationMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.deletePatientRegistrationError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewPatientRegistration.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  get genders() {
    return this.helperService.getGenderList();
  }
  get patientTypes() {
    return this.helperService.getPatientTypes();
  }
}
