import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { PrescriptionConstants } from '../constants/prescription-constants';
import { DoctorsPrescription } from '../prescription/model/doctor-prescription';
import { DrugFrequencyService } from 'app-hpms/app-admin/prescription-management/services/drug-frequency.service';
import { PatientRegistrationService } from 'app-hpms/app-hospital/patient-management/patient-registration/services/patient-registration.service';
import { DrugsService } from 'app-hpms/app-hospital/view-drugs/services/drugs.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { Observable, of } from 'rxjs';
import { DoctorsPrescriptionDetail } from '../prescription/model/doctors-prescription-detail';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';

@Injectable()
export class PrescriptionService {
  private _drugFrequencies: any[] = [];
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private drugFrequencyService: DrugFrequencyService,
    private helperService: HelperService,
    private patientRegistrationService: PatientRegistrationService,
    private drugsService: DrugsService,
    private adminDashboardService: AdminDashboardService
  ) {}
  save(data: DoctorsPrescription) {
    this._drugFrequencies = [];
    return this.baseService.post(ApiUrl.savePrescription, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Prescription', PrescriptionConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.saveError);
      })
    );
  }
  loadAllPatients() {
    return this.patientRegistrationService.getPatientList();
  }
  loadAllDrugs() {
    return this.drugsService.loadDrugsDdl();
  }
  loadMedicines() {
    return this.drugsService.loadMedicines();
  }
  loadPrescriptionDetailsById(id): Observable<DoctorsPrescriptionDetail[]> {
    //Set From Array with edit details
    return this.baseService
      .get<DoctorsPrescriptionDetail[]>(ApiUrl.getAllPrescriptionDetail + QueryFilterAttribute.prescriptionid + '/' + id)
      .pipe(
        catchError(err => {
          return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.listError);
        })
      );
  }
  loadPrescriptionByTemplateId(id): Observable<DoctorsPrescription> {
    return this.baseService.get<DoctorsPrescription>(ApiUrl.getPrescriptionByTemplateId + id).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.listError);
      })
    );
  }
  loadAllPrescriptionsById(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<DoctorsPrescription[]> {
    return this.baseService.get<DoctorsPrescription[]>(ApiUrl.getAllPrescription + queryFilterAttribute + '/' + filterValue).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.noRecords);
      })
    );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.deletePrescription + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Patient Prescription', PrescriptionConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      map(response => {
        return response[0].viewPrescriptions.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getAllDoctors() {
    return this.adminDashboardService.getAllDoctors();
  }
  getAllDrugFrequency() {
    if (this._drugFrequencies && this._drugFrequencies.length > 0) {
      return of(this._drugFrequencies);
    }
    return this.drugFrequencyService.getAll().pipe(
      map(res => {
        this._drugFrequencies = res;
        return this._drugFrequencies;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
