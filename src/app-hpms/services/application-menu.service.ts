import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';
@Injectable({ providedIn: 'root' })
export class ApplicationMenuService {
  private menus: RouteData[] = [];
  constructor(private baseService: BaseService) {}
  applicationMenus() {
    if (!this.menus && this.menus.length > 0) {
      return of(this.menus);
    }
    return this.baseService.get<RouteData[]>(ApiUrl.menus).pipe(
      map(menus => {
        this.menus = menus;
        return menus;
      })
    );
  }
}
