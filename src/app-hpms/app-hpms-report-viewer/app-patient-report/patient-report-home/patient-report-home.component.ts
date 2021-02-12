import { Component, OnInit } from '@angular/core';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-patient-report-home',
  templateUrl: './patient-report-home.component.html',
  styleUrls: ['./patient-report-home.component.scss']
})
export class PatientReportHomeComponent implements OnInit {
  constructor(private routeAccessPermissionService: RouteAccessPermissionService) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientReport);
  }

  ngOnInit(): void {}
}
