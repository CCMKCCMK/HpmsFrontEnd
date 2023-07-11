import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap, concatMap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { PatientRegistration } from '../model/patient-registration.model';
import { PatientRegistrationConstants } from '../constant/patient-registration.constant';
import { AppRoles, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { UserRegistration } from 'app-hpms/app-admin/admin/user-registration/user-registration';
import { UserRoleMapping } from 'app-hpms/app-permission/models/user-role-mapping';
import { PatientSaveResponse } from '../model/patient-save-response.model';
import { DataCacheHelper } from '@shared/services/data-cache-helper';
@Injectable({ providedIn: 'root' })
export class PatientRegistrationService extends DataCacheHelper {
  private _patientDdl: PatientDropdown[] = [];
  private _patientSaveResponse: PatientSaveResponse = { patientId: 0, userMembershipLogin: { username: '', password: '' } };
  private _patientId: number = 0;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {
    super();
  }
  save(data: PatientRegistration): any {
    this._patientSaveResponse = { patientId: 0, userMembershipLogin: { username: '', password: '' } };
    return this.baseService.post(ApiUrl.PatientManagement.Registration.save, data).pipe(
      tap(patientId => (this._patientId = patientId)),
      concatMap(() => this.savePatientToIdentityMembership(data)),
      concatMap(() => this.updateMembershipRole()),
      tap(() => {
        this.snackBarService.successNotification('Patient', PatientRegistrationConstants.message.success.PatientRegistrationMessage);
      }),
      map(() => {
        return this._patientSaveResponse;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.savePatientRegistrationError);
      })
    );
  }

  getPatientList(): Observable<PatientDropdown[]> {
    if (this._patientDdl?.length > 0) {
      return of(this._patientDdl);
    }
    return this.baseService.get<PatientDropdown[]>(ApiUrl.PatientManagement.Registration.getPatientList).pipe(
      tap(response => (this._patientDdl = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.loadPatientRegistrationError);
      })
    );
  }
  getAll(queryFilter?: QueryFilterAttribute, value?: string): Observable<PatientRegistration[]> {
    const filter = queryFilter || QueryFilterAttribute.none;
    let url = ApiUrl.PatientManagement.Registration.getAll.replace('{filterBy}', filter.toString());
    url = url + value;
    return this.baseService.get<PatientRegistration[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.loadPatientRegistrationError);
      })
    );
  }
  get(id): Observable<PatientRegistration> {
    const url = ApiUrl.PatientManagement.Registration.get + id;
    return this.baseService.get<PatientRegistration>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.loadPatientRegistrationError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientManagement.Registration.delete + id;
    return this.baseService.delete(url).pipe(
      map(response => {
        this._patientDdl = this.removeItemFromCache({
          itemList: this._patientDdl,
          filtetColumn: 'value',
          filterValue: id
        });
        this.snackBarService.successNotification('Patient', PatientRegistrationConstants.message.success.deletePatientRegistrationMessage);
        return response;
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
  private updatePatientDropdownOnSave(patientDetails: PatientRegistration) {
    this._patientDdl = this.updateItemToCache({
      itemList: this._patientDdl,
      item: { text: patientDetails?.patientname, value: this._patientId, contact: patientDetails?.contact },
      filtetColumn: 'value',
      filterValue: this._patientId
    });
  }
  private savePatientToIdentityMembership(data: PatientRegistration) {
    this.updatePatientDropdownOnSave(data);
    this._patientSaveResponse.patientId = this._patientId;
    this._patientSaveResponse.userMembershipLogin = this.helperService.getPatientLoginCredentials(this._patientId, data.patientname);
    const userRegistration: UserRegistration = {
      email: this._patientSaveResponse.userMembershipLogin?.username,
      firstName: data.patientname,
      lastName: data.patientname,
      phone: data.contact,
      isActive: true,
      userPassword: this._patientSaveResponse.userMembershipLogin?.password,
      loginAddress: '',
      roleId: -1,
      roleName: ''
    };
    return this.baseService.post(ApiUrl.saveUserToMembershipIdentity, userRegistration).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.savePatientRegistrationError);
      })
    );
  }
  private updateMembershipRole() {
    const roleData: UserRoleMapping = {
      userId: null,
      userEmail: this._patientSaveResponse.userMembershipLogin?.username,
      userRolesViewModel: [{ roleId: AppRoles.Patient, selected: true, roleName: AppRoles.Patient }]
    };
    return this.baseService.post(ApiUrl.addUserRoleIdentity, roleData).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PatientRegistrationConstants.message.error.savePatientRegistrationError);
      })
    );
  }
}
