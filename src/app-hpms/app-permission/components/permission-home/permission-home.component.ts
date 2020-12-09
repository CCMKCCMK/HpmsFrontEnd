import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { HelperService } from '@shared/services/helper.service';
import { MenuService } from 'app-hpms/services/menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { BaseHpms } from '@shared/models/base-hpms.model';

@Component({
  selector: 'hpms-permission-home',
  templateUrl: './permission-home.component.html',
  styleUrls: ['./permission-home.component.scss']
})
export class PermissionHomeComponent extends BaseHpms implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(location: Location, router: Router, helperService: HelperService, public menuService: MenuService) {
    super(location, router, helperService);
  }

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
