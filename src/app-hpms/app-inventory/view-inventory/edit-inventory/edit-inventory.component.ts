import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { Extension } from '@shared/extensions/extension';
import { VendorManagementService } from 'app-hpms/app-purchase-order/vendor-management/services/vendor-management.service';
import { InventoryType } from 'app-hpms/app-inventory/view-inventory-type/model/inventory-type.model';
import { InventoryTypeService } from 'app-hpms/app-inventory/view-inventory-type/services/inventory-type.service';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { forkJoin } from 'rxjs';
import { InventoryManagement } from '../model/inventory-management.model';
import { InventoryManagementService } from '../services/inventory-management.service';
import { ActivatedRoute } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-edit-inventory',
  templateUrl: './edit-inventory.component.html',
  styleUrls: ['./edit-inventory.component.scss'],
  providers: [InventoryManagementService, InventoryTypeService, VendorManagementService]
})
export class EditInventoryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: InventoryManagement = <InventoryManagement>{};
  inventoryTypeList: InventoryType[] = [];
  vendorList: SelectModel[] = [];
  selectedVendor: number;
  selectedInventoryType: number;
  faultedDate: Date;
  purchaseDate: Date;
  isFaulted: any;
  private capturedImages: any[];
  private _allowCamera = false;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private inventoryManagementService: InventoryManagementService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private inventoryTypeService: InventoryTypeService,
    private vendorManagementService: VendorManagementService,
    private activatedRoute: ActivatedRoute,
    private helperService: HelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.inventoryHome);
  }

  ngOnInit() {
    this.createForm();
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    this.loadDefaults();
    this.inventoryManagementService.get(id).subscribe(data => {
      this.data = data;
      if (id > 0) {
        this.editDataForm();
      }
    });
  }
  editDataForm() {
    this.formGroup.controls['itemname'].setValue(this.data.itemname ? this.data.itemname : '');
    this.selectedInventoryType = this.data.ivytypeid || -1;
    this.formGroup.controls['ivytypeid'].setValue(this.selectedInventoryType);
    this.formGroup.controls['buyingprice'].setValue(this.data.buyingprice ? this.data.buyingprice : '');
    this.purchaseDate = this.data.manufacturigdate ? new Date(this.data.manufacturigdate) : undefined;
    this.formGroup.controls['manufacturigdate'].setValue(this.purchaseDate);
    this.formGroup.controls['warrentyperiod'].setValue(this.data.warrentyperiod ? this.data.warrentyperiod : '');
    this.formGroup.controls['guarretyperiod'].setValue(this.data.guarretyperiod ? this.data.guarretyperiod : '');
    this.selectedVendor = this.data.vendorid || -1;
    this.formGroup.controls['vendorid'].setValue(this.selectedVendor);
    this.formGroup.controls['isfaulted'].setValue(this.data.isfaulted ? this.data.isfaulted : '');
    this.faultedDate = this.data.faulteddate ? new Date(this.data.faulteddate) : undefined;
    this.formGroup.controls['faulteddate'].setValue(this.faultedDate);
    this.formGroup.controls['repairsolution'].setValue(this.data.repairsolution ? this.data.repairsolution : '');
    this.formGroup.controls['description'].setValue(this.data.description ? this.data.description : '');
    this.formGroup.controls['invoicepath'].setValue(this.data.invoicepath ? this.data.invoicepath : '');
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getInventoryForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: InventoryManagement) {
    if (this.data && this.data.inventoryid > 0) {
      data.inventoryid = this.data.inventoryid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    data.ivytypeid = this.selectedInventoryType || null;
    data.vendorid = this.selectedVendor || null;
    if (!this.isFaulted) {
      data.faulteddate = null;
    }
    data.capturedImages = this.capturedImages || null;
    this.inventoryManagementService
      .save(data)
      .subscribe(() => this.helperService.redirectToRouteWithParam([GlobalConstant.hpmsLayout + '/hpmsInventory/inventoryhome']));
  }
  onSelectedVendor($event: SelectModel) {
    if ($event) {
      this.selectedVendor = $event.value;
    }
  }
  onSelectedInventoryType($event: InventoryType) {
    if ($event) {
      this.selectedInventoryType = $event?.ivytypeid;
    }
  }
  purchaseDateChange($event) {
    this.purchaseDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['manufacturigdate'].setValue($event);
    }
  }
  faultedDateChange($event) {
    this.faultedDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['faulteddate'].setValue($event);
    }
  }
  onCaptureItems($event) {
    this.capturedImages = $event;
    this._allowCamera = false;
  }
  openCamera() {
    this._allowCamera = true;
  }
  get disableFaultDate() {
    return !this.isFaulted ? 'disabled' : undefined;
  }
  get allowCamera() {
    return this._allowCamera;
  }
  private loadDefaults() {
    forkJoin([this.inventoryTypeService.getAll(), this.vendorManagementService.getVendorList()]).subscribe(response => {
      this.inventoryTypeList = Extension.isValidObject(response[0]) ? response[0] : undefined;
      this.vendorList = Extension.isValidObject(response[1]) ? response[1] : undefined;
    });
  }
}
