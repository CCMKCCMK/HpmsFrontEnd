import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';

@Component({
  selector: 'hpms-inventory-home',
  templateUrl: './inventory-home.component.html',
  styleUrls: ['./inventory-home.component.scss']
})
export class InventoryHomeComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  constructor(private router: Router, public menuService: MenuService) {}

  ngOnInit() {
    this.toolBarItems = this.menuService.getModuleMenus(this.router.url);
  }
}
