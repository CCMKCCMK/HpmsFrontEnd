import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PurchaseOrderService } from '../services/purchase-order.service';
import { PurchaseOrderMaster } from '../model/purchase-order-master.model';
import { VendorManagementService } from 'app-hpms/app-purchase-order/vendor-management/services/vendor-management.service';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { tap } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PurchaseEditDataService } from '../services/purchase-edit-data.service';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Component({
  selector: 'hpms-purchase-order-entry',
  templateUrl: './purchase-order-entry.component.html',
  styleUrls: ['./purchase-order-entry.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseOrderEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: PurchaseOrderMaster = <PurchaseOrderMaster>{};
  isenabled: boolean;
  selectedVendor: number;
  allVendors: SelectModel[] = [];
  vendorKeys: AppSelectOptionKeys = { textField: 'text', valueField: 'value' };
  orderDate: string;
  private _total: number;
  private _displayDetails: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private helperService: HelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private purchaseOrderService: PurchaseOrderService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private vendorManagementService: VendorManagementService,
    private dateFieldHelperService: DateFieldHelperService,
    private snackBarService: SnackBarService,
    private purchaseEditDataService: PurchaseEditDataService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.purchaseOrder);
  }

  ngOnInit() {
    this._displayDetails = false;
    this.createForm();
    this.loadDefaults();
  }
  OnSelectedVendorChange($event: SelectModel) {
    if ($event) {
      this.selectedVendor = $event.value;
    }
  }
  editDataForm() {
    this.formGroup.controls['orderid'].setValue(this.data?.orderid);
    this.orderDate = this.dateFieldHelperService.formatDateValue(this.data?.orderdate);
    this.formGroup.controls['orderdate'].setValue(this.orderDate);
    this.formGroup.controls['comments'].setValue(this.data?.comments);
    this.formGroup.controls['totalquantity'].setValue(this.data?.totalquantity);
    this.formGroup.controls['subtotal'].setValue(this.data?.subtotal);
    this.formGroup.controls['tax'].setValue(this.data?.tax);
    this.formGroup.controls['shippingcharge'].setValue(this.data?.shippingcharge);
    this.formGroup.controls['freecount'].setValue(this.data?.freecount);
    this.formGroup.controls['discountpercent'].setValue(this.data?.discountpercent);
    this.formGroup.controls['discountvalue'].setValue(this.data?.discountvalue);
    this.selectedVendor = this.data?.vendorid;
    this.formGroup.controls['vendorid'].setValue(this.selectedVendor);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPurchaseOrderMaster();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PurchaseOrderMaster) {
    if (this.data && this.data.poid > 0) {
      data.poid = this.data.poid;
    }
    data.vendorid = this.selectedVendor;
    if (!this.formGroup.valid || !this.validatePurchaseOrder) {
      return;
    }
    this.purchaseOrderService.save(data).subscribe(poId => {
      data.poid = poId;
      this.purchaseEditDataService.poMaster = data;
      this.redirectToDetails();
    });
  }
  get isEdit(): boolean {
    return this.data?.poid > 0;
  }
  get total(): number {
    return this._total;
  }
  orderDateChange($event) {
    this.orderDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['orderdate'].setValue($event);
    }
  }
  private redirectToDetails() {
    this.helperService.redirectToRouteWithParam([
      GlobalConstant.hpmsLayout + '/hpmsPurchase/purchaseOrder',
      this.data?.poid || 0,
      this.selectedVendor
    ]);
  }
  private loadDefaults() {
    this.loadVendors().subscribe(response => {
      response = Extension.isValidObject(response) ? response : undefined;
      this._displayDetails = true;
      if (this.data && this.data.poid > 0) {
        this.editDataForm();
      }
    });
  }
  get displayDetails(): boolean {
    return this._displayDetails;
  }
  private loadVendors() {
    return this.vendorManagementService.getVendorList().pipe(
      tap(vendors => {
        this.allVendors = Extension.isValidObject(vendors) ? vendors : undefined;
      })
    );
  }
  private get validatePurchaseOrder(): boolean {
    if (!this.selectedVendor || this.selectedVendor <= 0) {
      this.snackBarService.errorNotification('', 'Please select vendor');
      return false;
    }
    return true;
  }
}
