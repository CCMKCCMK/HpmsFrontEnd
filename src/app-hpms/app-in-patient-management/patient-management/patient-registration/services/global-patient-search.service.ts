import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GlobalPatientSearchService {
  constructor(private baseService: BaseService) {}
  getPatientList(searchKey: string): Observable<PatientDropdown[]> {
    return this.baseService.get<PatientDropdown[]>(ApiUrl.PatientManagement.Registration.getPatientsBySearchKey + searchKey);
  }
}
