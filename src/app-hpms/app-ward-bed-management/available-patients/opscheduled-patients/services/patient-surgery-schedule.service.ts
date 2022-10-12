import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { OperationTheaterPatientMap } from 'app-hpms/app-ward-bed-management/model/operation-theater-patient-map.model';

@Injectable()
export class PatientSurgeryScheduleService {
  constructor(private baseService: BaseService, private helperService: HelperService) {}

  getAll(): Observable<OperationTheaterPatientMap[]> {
    const apiUrl = ApiUrl.WardManagement.PatientBedMap.all;
    return this.baseService.get<OperationTheaterPatientMap[]>(apiUrl).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.noItemsFetchError);
      })
    );
  }
  getGridColumns(): Observable<GridColumns[]> {
    return this.baseService.getJson<any>(ApiUrl.wardAppGridSettings).pipe(
      map(response => {
        return response?.viewOperationTheaterPatientMaps?.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
