import { Component, OnInit } from '@angular/core';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-pharmacy-report-home',
  templateUrl: './pharmacy-report-home.component.html',
  styleUrls: ['./pharmacy-report-home.component.scss']
})
export class PharmacyReportHomeComponent implements OnInit {
  constructor(private routeAccessPermissionService: RouteAccessPermissionService) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.pharmacyReport);
  }
  ngOnInit(): void {}
}
