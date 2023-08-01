import { Component, OnInit } from '@angular/core';
import { ModalCloseService } from '@shared/services/modal-close.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'hpms-screen-permission-modal',
  templateUrl: './screen-permission-modal.component.html',
  styleUrls: ['./screen-permission-modal.component.scss']
})
export class ScreenPermissionModalComponent implements OnInit {
  open = false;
  constructor(private routeAccessPermissionService: RouteAccessPermissionService, private modalCloseService: ModalCloseService) {}

  ngOnInit(): void {
    this.routeAccessPermissionService.hasRouteAccess$.pipe(filter(response => !response)).subscribe(response => {
      this.open = true;
    });
  }
  close() {
    this.open = false;
    this.routeAccessPermissionService.resetRouteAccess();
    this.modalCloseService.closePopout();
  }
}
