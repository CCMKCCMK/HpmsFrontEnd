import { Directive, Input, OnInit, ElementRef } from '@angular/core';
import { PermissionService } from 'app-hpms/services/permission.service';

@Directive({
  selector: '[addItemByPermission]'
})
export class AccessControlDirective implements OnInit {
  constructor(private elementRef: ElementRef, private permisssionService: PermissionService) {}

  ngOnInit() {
    this.elementRef.nativeElement.style.display = 'none';
    this.addItemByPermission();
  }
  private addItemByPermission() {
    const accessControls: boolean = this.permisssionService.isPatient;
    this.elementRef.nativeElement.style.display = accessControls ? 'none' : 'block';
  }
}
