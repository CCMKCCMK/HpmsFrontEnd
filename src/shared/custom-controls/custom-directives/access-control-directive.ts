import { Directive, ElementRef, Input } from '@angular/core';
import { PermissionService } from 'app-hpms/services/permission.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { delay, filter } from 'rxjs/operators';
@Directive({
  selector: '[addItemByPermission]'
})
export class AccessControlDirective {
  @Input('routeName') set routeName(value: string) {
    this._routeName = value;
  }
  //create/edit/delete
  @Input('action') set action(userAction: string) {
    this._userAction = userAction;
    if (this._routeName && this._userAction) {
      this.hideControlByPermission();
    }
  }
  private _routeName: string;
  private _userAction: string;
  constructor(
    private elementRef: ElementRef,
    private permisssionService: PermissionService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    setTimeout(() => {
      this.addItemByPermission();
    }, 500);
  }
  private hideControlByPermission() {
    if (!this.elementRef) {
      return;
    }
    this.routeAccessPermissionService
      .hasValidUserActionPermission(this._routeName, this._userAction)
      .pipe(delay(1000))
      .subscribe(validPerm => {
        const cssDisplay = !validPerm ? 'none  ' : 'inline';
        this.elementRef.nativeElement.style.display = cssDisplay;
        this.elementRef.nativeElement.style.display = cssDisplay;
      });
  }

  private addItemByPermission() {
    if (!this.elementRef) {
      return;
    }
    this.elementRef.nativeElement.style.display = 'none';
    const accessControls: boolean = this.permisssionService.isPatient;
    this.elementRef.nativeElement.style.display = accessControls ? 'none' : 'inline';
  }
}
