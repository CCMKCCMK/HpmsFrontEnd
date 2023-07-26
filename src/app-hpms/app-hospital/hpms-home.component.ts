import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import 'rxjs/add/operator/filter';
import { MenuService } from 'app-hpms/services/menu.service';
import { Router } from '@angular/router';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-home',
  templateUrl: './hpms-home.component.html',
  styleUrls: ['./hpms-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HpmsHomeComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private headerMenuService: HeaderMenuService, private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.headerMenuService.setActiveRoute(GlobalConstant.hpmsHospitalHome);
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
