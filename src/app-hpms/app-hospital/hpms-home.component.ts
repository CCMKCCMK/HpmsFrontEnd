import { HelperService } from '@shared/services/helper.service';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Location } from '@angular/common';
import 'rxjs/add/operator/filter';
import { MenuService } from 'app-hpms/services/menu.service';
import { Router } from '@angular/router';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { BaseHpms } from '@shared/models/base-hpms.model';

@Component({
  selector: 'hpms-home',
  templateUrl: './hpms-home.component.html',
  styleUrls: ['./hpms-home.component.scss']
})
export class HpmsHomeComponent extends BaseHpms implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(location: Location, router: Router, helperService: HelperService, public menuService: MenuService) {
    super(location, router, helperService);
  }

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
