import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
@Injectable({ providedIn: 'root' })
export class ApplicationMenuService {
  constructor(private baseService: BaseService) {}
  applicationMenus() {
    return this.baseService.get<RouteData[]>(ApiUrl.menus);
  }
}
