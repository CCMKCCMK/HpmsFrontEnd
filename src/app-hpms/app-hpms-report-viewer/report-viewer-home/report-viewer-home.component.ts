import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { BaseHpms } from '@shared/models/base-hpms.model';
import { HelperService } from '@shared/services/helper.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';

@Component({
  selector: 'hpms-report-viewer-home',
  templateUrl: './report-viewer-home.component.html',
  styleUrls: ['./report-viewer-home.component.scss']
})
export class ReportViewerHomeComponent extends BaseHpms implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(location: Location, router: Router, helperService: HelperService, public menuService: MenuService) {
    super(location, router, helperService);
  }

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
