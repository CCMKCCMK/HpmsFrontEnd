import { Component, OnInit } from '@angular/core';
import 'rxjs/add/operator/filter';
import { MenuService } from 'app-hpms/services/menu.service';
import { Router } from '@angular/router';
import { RouteData } from 'app-hpms/commons/model/route-data.model';

@Component({
  selector: 'hpms-home',
  templateUrl: './hpms-home.component.html',
  styleUrls: ['./hpms-home.component.scss']
})
export class HpmsHomeComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
