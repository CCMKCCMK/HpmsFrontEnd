import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { map, catchError } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { AdminConstants } from '../admin/constants/admin.constants';
import { Disease } from '../prescription-management/disease/Disease';
import { DoctorRegistration } from '../admin/user-registration/DoctorRegistration';
@Injectable()
export class AdminService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  saveDisease(disease: Disease) {
    return this.baseService.post(ApiUrl.saveDiagonistics, disease).pipe(
      map(() => {
        this.snackBarService.successNotification('Disease', AdminConstants.message.success.saveDisease);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, AdminConstants.message.error.saveDiseaseError);
      })
    );
  }

  saveUser(doctorRegistration: DoctorRegistration) {
    doctorRegistration.dateOfBirth = this.helperService.parseDate(doctorRegistration.dateOfBirth);
    return this.baseService.post(ApiUrl.saveUser, doctorRegistration).pipe(
      map(() => {
        this.snackBarService.successNotification('User', AdminConstants.message.success.saveUser);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, AdminConstants.message.error.saveUserError);
      })
    );
  }
}
