import { ApplicationMenuService } from './../../services/application-menu.service';
import { Injectable } from '@angular/core';
@Injectable()
export class MenuTreeService {
  constructor(private applicationMenuService: ApplicationMenuService) {}
  getMenus() {
    return this.applicationMenuService.applicationMenus();
  }
}
