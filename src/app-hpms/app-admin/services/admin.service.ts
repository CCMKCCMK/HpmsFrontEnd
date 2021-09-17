import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { map, catchError } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { Disease } from '../prescription-management/disease/Disease';
import { DoctorRegistration } from '../admin/user-registration/DoctorRegistration';
@Injectable()
export class AdminService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  saveDisease(disease: Disease) {
    return this.baseService.post(ApiUrl.saveDiagonistics, disease).pipe(
      map(() => {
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

  saveUser(doctorRegistration: DoctorRegistration) {
    doctorRegistration.dateOfBirth = this.helperService.parseDate(doctorRegistration.dateOfBirth);
    return this.baseService.post(ApiUrl.saveUser, doctorRegistration).pipe(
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
}
