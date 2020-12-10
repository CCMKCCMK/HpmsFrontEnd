import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { MenuService } from 'app-hpms/services/menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { BaseHpms } from '@shared/models/base-hpms.model';

@Component({
  selector: 'hpms-hpms-reports-designer',
  templateUrl: './hpms-reports-designer.component.html',
  styleUrls: ['./hpms-reports-designer.component.scss']
})
export class HpmsReportsDesignerComponent extends BaseHpms implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(location: Location, router: Router, helperService: HelperService, public menuService: MenuService) {
    super(location, router, helperService);
  }

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
