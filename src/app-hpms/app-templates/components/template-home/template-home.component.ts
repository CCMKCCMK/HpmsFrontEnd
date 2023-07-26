import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { MenuService } from 'app-hpms/services/menu.service';

@Component({
  selector: 'hpms-template-home',
  templateUrl: './template-home.component.html',
  styleUrls: ['./template-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TemplateHomeComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private headerMenuService: HeaderMenuService, private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.headerMenuService.setActiveRoute(GlobalConstant.hpmsTemplates);
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
