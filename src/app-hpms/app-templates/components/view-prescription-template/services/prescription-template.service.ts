import { Injectable } from '@angular/core';
import { catchError, map } from 'rxjs/operators';
import { PrescriptionTemplateDetail } from '../prescription-template/model/prescription-template-detail';
import { PrescriptionTemplateConstants } from '../constants/prescription-template-constants';
import { Observable, of } from 'rxjs';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { DrugFrequencyService } from 'app-hpms/app-admin/prescription-management/services/drug-frequency.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { DrugsService } from 'app-hpms/app-hospital/view-drugs/services/drugs.service';
import { PrescriptionTemplate } from '../prescription-template/model/prescription-template';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';

@Injectable()
export class PrescriptionTemplateService {
  private _drugFrequencies: any[] = [];
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private drugFrequencyService: DrugFrequencyService,
    private helperService: HelperService,
    private drugsService: DrugsService,
    private adminDashboardService: AdminDashboardService
  ) {}
  save(data: PrescriptionTemplate) {
    return this.baseService.post(ApiUrl.PrescriptionTemplateManagement.PrecriptionTemplate.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Prescription Template', PrescriptionTemplateConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionTemplateConstants.message.error.saveError);
      })
    );
  }
  loadAllDrugs() {
    return this.drugsService.loadDrugsDdl();
  }
  loadPrescriptionDetailsById(id): Observable<PrescriptionTemplateDetail[]> {
    //Set From Array with edit details
    return this.baseService
      .get<PrescriptionTemplateDetail[]>(
        ApiUrl.PrescriptionTemplateManagement.PrecriptionTemplateDetails.all + QueryFilterAttribute.prescriptionid + '/' + id
      )
      .pipe(
        catchError(err => {
          return this.helperService.catchHttpError(err, PrescriptionTemplateConstants.message.error.listError);
        })
      );
  }
  loadAllPrescriptionTemplateById(queryFilterAttribute: QueryFilterAttribute, filterValue: any): Observable<PrescriptionTemplate[]> {
    return this.baseService
      .get<PrescriptionTemplate[]>(ApiUrl.PrescriptionTemplateManagement.PrecriptionTemplate.all + queryFilterAttribute + '/' + filterValue)
      .pipe(
        catchError(err => {
          return this.helperService.catchHttpError(err, PrescriptionTemplateConstants.message.error.noRecords);
        })
      );
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.PrescriptionTemplateManagement.PrecriptionTemplateDetails.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Prescription Template', PrescriptionTemplateConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionTemplateConstants.message.error.deleteError);
      })
    );
  }

  getGridSettings(): Observable<any> {
    return this.baseService.getJson<any>(ApiUrl.templateGridSettings).pipe(
      map(response => {
        return response && response.viewPrescriptionTemplate ? response.viewPrescriptionTemplate?.columnConfig : [];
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
