import { Component, OnInit } from '@angular/core';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-manage-doctors',
  templateUrl: './manage-doctors.component.html',
  styleUrls: ['./manage-doctors.component.scss']
})
export class ManageDoctorsComponent implements OnInit {
  constructor(private routeAccessPermissionService: RouteAccessPermissionService) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.doctorManagement);
  }

  ngOnInit(): void {}
}
