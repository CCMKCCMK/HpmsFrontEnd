import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';

@Component({
  selector: 'hpms-template-home',
  templateUrl: './template-home.component.html',
  styleUrls: ['./template-home.component.scss']
})
export class TemplateHomeComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
