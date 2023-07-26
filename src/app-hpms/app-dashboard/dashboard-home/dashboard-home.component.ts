import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-dashboard-home',
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardHomeComponent implements OnInit {
  constructor(private headerMenuService: HeaderMenuService) {}
  ngOnInit(): void {
    this.headerMenuService.setActiveRoute(GlobalConstant.hpmsDahboard);
  }
}
