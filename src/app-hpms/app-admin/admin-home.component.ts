import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from 'app-hpms/services/menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminHomeComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private headerMenuService: HeaderMenuService, private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.headerMenuService.setActiveRoute(GlobalConstant.hpmsAdmin);
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
