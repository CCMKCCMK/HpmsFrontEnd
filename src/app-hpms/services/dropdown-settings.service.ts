import { Injectable } from '@angular/core';
import { DropdownSettings } from 'app-hpms/commons/model/dropdown-settings.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable } from 'rxjs';
import { BaseService } from '../../shared/services/base.service';

@Injectable({ providedIn: 'root' })
export class DropDownSettingsService {
  constructor(private baseService: BaseService) {}
  loadSettings(): Observable<DropdownSettings> {
    return this.baseService.getJson(ApiUrl.dropdownSettings);
  }
}
