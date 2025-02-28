import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { DentalPatientTeethExamination } from '../model/dental-patient-teeth-examination.model';

@Injectable()
export class DentalPatientTeethExaminationService {
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: DentalPatientTeethExamination) {
    return this.baseService.post(ApiUrl.PatientManagement.PatientOnGoingTreatments.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('', GlobalMessageConstants.message.success.saveSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.saveError);
      })
    );
  }
  getAllByPatientId(patientId: number): Observable<DentalPatientTeethExamination[]> {
    return this.baseService
      .get<DentalPatientTeethExamination[]>(ApiUrl.PatientManagement.PatientOnGoingTreatments.allByPatientId + patientId)
      .pipe(
        catchError(err => {
          return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
        })
      );
  }
  getAll(): Observable<DentalPatientTeethExamination[]> {
    return this.baseService.get<DentalPatientTeethExamination[]>(ApiUrl.PatientManagement.PatientOnGoingTreatments.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  get(id): Observable<DentalPatientTeethExamination> {
    if (id === 0) {
      return of(<DentalPatientTeethExamination>{});
    }
    const url = ApiUrl.PatientManagement.PatientOnGoingTreatments.get + id;
    return this.baseService.get<DentalPatientTeethExamination>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.PatientManagement.PatientOnGoingTreatments.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }
}
