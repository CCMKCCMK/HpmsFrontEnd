import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { VendorManagementService } from 'app-hpms/app-admin/vendor-management/services/vendor-management.service';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { tap } from 'rxjs/operators';
import { Extension } from '@shared/extensions/extension';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Router } from '@angular/router';
import { PurchaseReceiptMaster } from '../model/purchase-receipt-master.model';
import { PurchaseReceiptService } from '../services/purchase-receipt.service';
import { PurchaseReceiptEditDataService } from '../services/purchase-receipt-edit-data.service';
@Component({
  selector: 'hpms-purchase-Receipt-entry',
  templateUrl: './purchase-Receipt-entry.component.html',
  styleUrls: ['./purchase-Receipt-entry.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseReceiptEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: PurchaseReceiptMaster = <PurchaseReceiptMaster>{};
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
    private router: Router,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private purchaseReceiptService: PurchaseReceiptService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private vendorManagementService: VendorManagementService,
    private fieldHelperService: FieldHelperService,
    private snackBarService: SnackBarService,
    private purchaseReceiptEditDataService: PurchaseReceiptEditDataService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.purchaseReceipt);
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
    this.formGroup.controls['Receiptid'].setValue(this.data?.poid);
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
    this.selectedVendor = this.data?.vendorid;
    this.formGroup.controls['vendorid'].setValue(this.selectedVendor);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPurchaseDetails();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PurchaseReceiptMaster) {
    if (this.data && this.data.poid > 0) {
      data.poid = this.data.poid;
    }
    data.vendorid = this.selectedVendor;
    if (!this.formGroup.valid || !this.validatePurchaseReceipt) {
      return;
    }
    this.purchaseReceiptService.save(data).subscribe(poId => {
      data.poid = poId;
      this.purchaseReceiptEditDataService.vendorId = this.selectedVendor;
      this.purchaseReceiptEditDataService.poMaster = data;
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
    this.router.navigate(['#/hpmsHospitalHome/purchaseReceipt', this.data?.poid || 0]);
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
  private get validatePurchaseReceipt(): boolean {
    if (!this.selectedVendor || this.selectedVendor <= 0) {
      this.snackBarService.errorNotification('', 'Please select vendor');
      return false;
    }
    return true;
  }
}
