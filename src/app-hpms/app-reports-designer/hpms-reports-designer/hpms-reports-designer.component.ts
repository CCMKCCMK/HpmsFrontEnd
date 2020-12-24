import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from 'app-hpms/services/menu.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';

@Component({
  selector: 'hpms-hpms-reports-designer',
  templateUrl: './hpms-reports-designer.component.html',
  styleUrls: ['./hpms-reports-designer.component.scss']
})
export class HpmsReportsDesignerComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
