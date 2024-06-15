import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { map, catchError, tap } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { Observable, of } from 'rxjs';
import { DataCacheHelper } from '@shared/services/data-cache-helper';
import { Disease } from '../view-disease/disease/Disease';
import { Role } from 'app-hpms/commons/model/role.model';
import { UserRegistration } from 'app-hpms/commons/model/user-registration.model';
@Injectable({ providedIn: 'root' })
export class AdminDashboardService extends DataCacheHelper {
  private _allUsers: UserRegistration[] = [];
  private _itemList: Disease[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {
    super();
  }
  saveDisease(disease: Disease) {
    return this.baseService.post(ApiUrl.saveDiagonistics, disease).pipe(
      map(savedId => {
        this.updateDiseaseToCache(disease, savedId);
        this.snackBarService.successNotificationUniversel(
          { key: 'admin.admin.message.head.disease' },
          { key: 'admin.admin.message.success.saveDisease' }
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.saveDiseaseError');
      })
    );
  }

  saveUser(userRegistration: UserRegistration) {
    userRegistration.dateOfBirth = this.helperService.parseDate(userRegistration.dateOfBirth);
    return this.baseService.post(ApiUrl.saveUserToMembershipIdentity, userRegistration).pipe(
      map(() => {
        this.snackBarService.successNotificationUniversel(
          { key: 'admin.admin.message.head.user' },
          { key: 'admin.admin.message.success.saveUser' }
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.saveUserError');
      })
    );
  }
  deleteUser(loginEmailId: string) {
    const url = ApiUrl.deleteUser + loginEmailId;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotificationUniversel(
          { key: 'admin.admin.message.head.user' },
          { key: 'admin.admin.message.success.userSuccessFull' }
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.userError');
      })
    );
  }
  deleteDisease(id) {
    return this.baseService.delete(ApiUrl.deleteDiagonistics + id).pipe(
      map(response => {
        this._itemList = this.removeItemFromCache({
          itemList: this._itemList,
          filtetColumn: 'diseaseId',
          filterValue: id
        });
        this.snackBarService.successNotificationUniversel(
          { key: 'admin.admin.message.head.disease' },
          { key: 'admin.admin.message.success.diseaseSuccessFull' }
        );
        return response;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.diseaseError');
      })
    );
  }
  getRoles(): Observable<Role[]> {
    return this.baseService.get<Role[]>(ApiUrl.getAllRoles).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.allRolesFetchError');
      })
    );
  }
  getDiseases(): Observable<Disease[]> {
    if (this._itemList?.length > 0) {
      return of(this._itemList);
    }
    return this.baseService.get<Disease[]>(ApiUrl.getAllDiagnostics).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.allDiseasesFetchError');
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.gridSettingsError');
      })
    );
  }
  getUsers(): Observable<UserRegistration[]> {
    return this.baseService.get<UserRegistration[]>(ApiUrl.getAllUsers).pipe(
      tap(users => (this._allUsers = users)),
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.allUsersFetchError');
      })
    );
  }
  get users() {
    return this._allUsers;
  }

  private updateDiseaseToCache(data: Disease, id: any) {
    this._itemList = this.updateItemToCache({
      itemList: this._itemList,
      item: data,
      filtetColumn: 'diseaseId',
      filterValue: id
    });
  }
}
