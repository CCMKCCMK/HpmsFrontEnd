import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { HelperService } from '@shared/services/helper.service';
import { MenuService } from 'app-hpms/services/menu.service';
import { PerfectScrollbarBase } from '@shared/models/perfect.scroll-bar-base.model';
import { RouteData } from 'app-hpms/commons/model/route-data.model';

@Component({
  selector: 'hpms-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.scss']
})
export class AdminHomeComponent extends PerfectScrollbarBase implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(location: Location, router: Router, helperService: HelperService, public menuService: MenuService) {
    super(location, router, helperService);
  }

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);  
  }
}
