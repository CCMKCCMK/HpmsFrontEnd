import { Component, OnInit } from '@angular/core';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-laboratory-report-home',
  templateUrl: './laboratory-report-home.component.html',
  styleUrls: ['./laboratory-report-home.component.scss']
})
export class LaboratoryReportHomeComponent implements OnInit {
  constructor(private routeAccessPermissionService: RouteAccessPermissionService) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.laboratoryReport);
  }

  ngOnInit(): void {}
}
