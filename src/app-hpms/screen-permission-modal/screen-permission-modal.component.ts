import { Component, OnInit } from '@angular/core';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'hpms-screen-permission-modal',
  templateUrl: './screen-permission-modal.component.html',
  styleUrls: ['./screen-permission-modal.component.scss']
})
export class ScreenPermissionModalComponent implements OnInit {
  open = false;
  private modalClass = 'sliding-modal';
  constructor(private routeAccessPermissionService: RouteAccessPermissionService) {}

  ngOnInit(): void {
    this.routeAccessPermissionService.hasRouteAccess$.pipe(filter(response => !response)).subscribe(response => {
      this.open = true;
    });
  }
  close() {
    this.open = false;
    this.routeAccessPermissionService.resetRouteAccess();
    this.closeUnAuthorisedModal();
  }
  private closeUnAuthorisedModal() {
    const allModals = document.getElementsByClassName(this.modalClass);
    if (allModals.length > 0) {
      for (let index = 0; index < allModals.length; index++) {
        if (allModals[index]?.className.toLowerCase().indexOf('open') > -1) {
          const children = allModals[index]?.children;
          for (let childIndex = 0; childIndex < children?.length; childIndex++) {
            const closeButton = children[childIndex]?.getElementsByClassName('close-button');
            if (closeButton.length > 0) {
              const element = closeButton[0] as HTMLButtonElement;
              if (element) {
                element.click();
              }
            }
          }
        }
      }
    }
  }
}
