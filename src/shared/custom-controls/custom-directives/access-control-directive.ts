import { Directive, ElementRef } from '@angular/core';
import { PermissionService } from 'app-hpms/services/permission.service';

@Directive({
  selector: '[addItemByPermission]'
})
export class AccessControlDirective {
  constructor(private elementRef: ElementRef, private permisssionService: PermissionService) {
    setTimeout(() => {
      this.addItemByPermission();
    }, 500);
  }

  private addItemByPermission() {
    if (!this.elementRef) {
      return;
    }
    this.elementRef.nativeElement.style.display = 'none';
    const accessControls: boolean = this.permisssionService.isPatient;
    this.elementRef.nativeElement.style.display = accessControls ? 'none' : 'block';
  }
}
