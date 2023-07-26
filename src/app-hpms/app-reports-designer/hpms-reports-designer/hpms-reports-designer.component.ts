import { Component, OnInit, OnDestroy, Inject, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from 'app-hpms/services/menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { DOCUMENT } from '@angular/common';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-hpms-reports-designer',
  templateUrl: './hpms-reports-designer.component.html',
  styleUrls: ['./hpms-reports-designer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HpmsReportsDesignerComponent implements OnInit, OnDestroy {
  toolBarItems: RouteData[] = [];
  cssId = 'reportDesignetBootstrap';
  constructor(
    private headerMenuService: HeaderMenuService,
    private router: Router,
    public menuService: MenuService,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit() {
    this.headerMenuService.setActiveRoute(GlobalConstant.hpmsReportDesigner);
    this.loadIfNot('../../../assets/css/bootstrap.css');
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
  loadIfNot(url) {
    const element = document.getElementById(this.cssId);
    if (!element) {
      var head = document.getElementsByTagName('head')[0];
      var link = document.createElement('link');
      link.id = this.cssId;
      link.rel = 'stylesheet';
      link.type = 'text/css';
      link.href = url;
      link.media = 'all';
      head.appendChild(link);
    } else {
      if (element) {
        element.removeAttribute('disabled');
      }
    }
  }
  disable() {
    const element = document.getElementById(this.cssId); //.disabled = true;
    if (element) {
      element.setAttribute('disabled', 'true');
    }
  }
  ngOnDestroy() {
    this.disable();
  }
}
