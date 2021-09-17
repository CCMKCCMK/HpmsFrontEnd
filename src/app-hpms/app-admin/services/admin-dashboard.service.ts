import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { map, catchError } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { Observable } from 'rxjs';
import { DoctorRegistration } from '../admin/user-registration/DoctorRegistration';
import { Role } from '../admin/role/Role';
import { Disease } from '../prescription-management/disease/Disease';
import { AppRoles, QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
@Injectable({ providedIn: 'root' })
export class AdminDashboardService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}

  deleteUser(id) {
    return this.baseService.delete(ApiUrl.deleteUser + id).pipe(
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
      map(() => {
        this.snackBarService.successNotificationUniversel(
          { key: 'admin.admin.message.head.disease' },
          { key: 'admin.admin.message.success.diseaseSuccessFull' }
        );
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
  getUsers(): Observable<DoctorRegistration[]> {
    return this.baseService.get<DoctorRegistration[]>(ApiUrl.getAllUsers + QueryFilterAttribute.none + '/' + null).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, 'admin.admin.message.error.allUsersFetchError');
      })
    );
  }
  getAllDoctors(): Observable<DoctorRegistration[]> {
    return this.getUsers().pipe(
      map(response => {
        return response.filter(x => x.roleName && x.roleName.toLowerCase() === AppRoles.Doctor.toLowerCase());
      })
    );
  }
}
