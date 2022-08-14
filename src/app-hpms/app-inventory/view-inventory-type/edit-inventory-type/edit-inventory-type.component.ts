import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { InventoryType } from '../model/inventory-type.model';
import { InventoryTypeService } from '../services/inventory-type.service';

@Component({
  selector: 'hpms-edit-inventory-type',
  templateUrl: './edit-inventory-type.component.html',
  styleUrls: ['./edit-inventory-type.component.scss'],

  providers: [InventoryTypeService]
})
export class EditInventoryTypeComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: InventoryType = <InventoryType>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private inventoryTypeService: InventoryTypeService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.inventoryHome);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['name'].setValue(this.data.name ? this.data.name : '');
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInventoryTypeForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: InventoryType) {
    if (this.data && this.data.ivytypeid > 0) {
      data.ivytypeid = this.data.ivytypeid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.inventoryTypeService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data && this.data.ivytypeid > 0) {
      this.editDataForm();
    }
  }
}
