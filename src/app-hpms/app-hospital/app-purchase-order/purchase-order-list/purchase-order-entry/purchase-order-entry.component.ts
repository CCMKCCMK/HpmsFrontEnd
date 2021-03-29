import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PurchaseOrderService } from '../services/purchase-order.service';
import { PurchaseOrderMaster } from '../model/purchase-order-master.model';
import { VendorManagementService } from 'app-hpms/app-admin/vendor-management/services/vendor-management.service';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { tap } from 'rxjs/operators';
import { forkJoin } from 'rxjs';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { Extension } from '@shared/extensions/extension';
import { FieldHelperService } from '@shared/services/field-helper.service';
@Component({
  selector: 'hpms-purchase-order-entry',
  templateUrl: './purchase-order-entry.component.html',
  styleUrls: ['./purchase-order-entry.component.scss'],
  providers: [PurchaseOrderService]
})
export class PurchaseOrderEntryComponent implements OnInit {
  formGroup: FormGroup;
  data: PurchaseOrderMaster = <PurchaseOrderMaster>{};
  isenabled: boolean;
  selectedVendor: number;
  allVendors: SelectModel[] = [];
  purchaseOrderDetails: PurchaseOrderDetails[] = [];
  vendorKeys: AppSelectOptionKeys = { textField: 'text', valueField: 'value' };
  orderDate: string;
  private _total: number;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private purchaseOrderService: PurchaseOrderService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private vendorManagementService: VendorManagementService,
    private fieldHelperService: FieldHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.purchaseOrder);
  }

  ngOnInit() {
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
    this.selectedVendor = this.data?.vendorid;
    this.formGroup.controls['vendorid'].setValue(this.selectedVendor);
    this.orderDate = this.fieldHelperService.formatDateValue(this.data?.orderdate);
    this.formGroup.controls['orderdate'].setValue(this.orderDate);
    this.formGroup.controls['comments'].setValue(this.data?.comments);
    this.formGroup.controls['totalquantity'].setValue(this.data?.totalquantity);
    this.formGroup.controls['subtotal'].setValue(this.data?.subtotal);
    this.formGroup.controls['tax'].setValue(this.data?.tax);
    this.formGroup.controls['shippingcharge'].setValue(this.data?.shippingcharge);
    this.formGroup.controls['freecount'].setValue(this.data?.freecount);
    this.formGroup.controls['discountpercent'].setValue(this.data?.discountpercent);
    this.formGroup.controls['discountvalue'].setValue(this.data?.discountvalue);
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
    if (!this.formGroup.valid) {
      return;
    }
    this.purchaseOrderService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  get isEdit(): boolean {
    return this.data?.poid > 0;
  }
  get total(): number {
    return this._total;
  }
  calculateTotal() {}
  private loadDefaults() {
    forkJoin([this.purchaseOrderService.getAllDetails(this.data?.poid), this.loadVendors()]).subscribe(response => {
      this.purchaseOrderDetails = Extension.isValidObject(response[0]) ? response[0] : undefined;
      if (this.data && this.data.poid > 0) {
        this.editDataForm();
      }
    });
  }
  private loadVendors() {
    return this.vendorManagementService.getVendorList().pipe(
      tap(vendors => {
        this.allVendors = Extension.isValidObject(vendors) ? vendors : undefined;
      })
    );
  }
}
