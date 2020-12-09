import { ApplicationMenuService } from './../../services/application-menu.service';
import { Injectable } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
@Injectable()
export class MenuTreeService {
  constructor(private applicationMenuService: ApplicationMenuService) {}
  getMenus() {
    return this.applicationMenuService.applicationMenus();
  }
}
