import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PurchaseEditDataService } from '../services/purchase-edit-data.service';
import { PurchaseOrderService } from '../services/purchase-order.service';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { PoDetailsModalResponse } from '../model/podetails-modal-response';
import { PurchaseOrderMaster } from '../model/purchase-order-master.model';
import { VendorManagementService } from 'app-hpms/app-purchase-order/vendor-management/services/vendor-management.service';
import { VendorDetails } from 'app-hpms/app-purchase-order/vendor-management/model/vendor-details.model';

@Component({
  selector: 'hpms-purchase-enrty-main',
  templateUrl: './purchase-enrty-main.component.html',
  styleUrls: ['./purchase-enrty-main.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseEnrtyMainComponent implements OnInit {
  purchaseOrderDetails: PurchaseOrderDetails[] = [];
  dataSource: PurchaseOrderDetails = <PurchaseOrderDetails>{};
  id: string;
  vendorId: string;
  private _poMaster: PurchaseOrderMaster = <PurchaseOrderMaster>{};
  private _vendorDetails: VendorDetails = <VendorDetails>{};
  private _displayModal = false;
  constructor(
    private route: ActivatedRoute,
    private purchaseEditDataService: PurchaseEditDataService,
    private vendorManagementService: VendorManagementService,
    private purchaseOrderService: PurchaseOrderService,
    private confirmDialogService: ConfirmDialogService
  ) {}
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.vendorId = this.route.snapshot.paramMap.get('vendorId');
    this.loadGridList();
    this.loadVendorDetail();
  }
  editDetails(data: PurchaseOrderDetails) {
    this.displayModal = false;
    this.dataSource = data;
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  deleteDetails(data: PurchaseOrderDetails) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.purchaseOrderService.deleteDetails(data?.detailid))
      )
      .subscribe(() => this.removeItemById(data?.detailid));
  }
  addNewDetails() {
    this.displayModal = false;
    this.dataSource = <PurchaseOrderDetails>{ poid: this.poMaster?.poid };
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  onModalClose($event: PoDetailsModalResponse) {
    this.displayModal = false;
    this.addItem($event?.purchaseOrderDetails);
  }
  get loadGridData(): boolean {
    return this.purchaseOrderDetails?.length > 0;
  }
  set displayModal(value: boolean) {
    this._displayModal = value;
  }
  get displayModal(): boolean {
    return this._displayModal;
  }
  get poMaster(): PurchaseOrderMaster {
    return this._poMaster;
  }
  get vendorDetails(): VendorDetails {
    return this._vendorDetails;
  }
  get totalWithoutTax() {
    return this._poMaster?.grandTotal - this._poMaster?.tax;
  }

  get enablePayment(): boolean {
    return this.poMaster.poid > 0 && this.poMaster?.grandTotal > 0;
  }
  get discountPercentage(): number {
    return this._poMaster?.discountpercent;
  }
  calculateTaxForRowItem(data: PurchaseOrderDetails) {
    if (!data) {
      return;
    }
    const total = data?.unitprice * this._poMaster.totalquantity;
    let cgstPercentageValue = data?.gstPercent / 100;
    let sgstPercentageValue = data?.gstValue / 100;
    if (cgstPercentageValue === 0 && sgstPercentageValue === 0) {
      return 0;
    }
    return total - cgstPercentageValue - sgstPercentageValue;
  }
  private addItem(data: PurchaseOrderDetails) {
    if (!data || data?.detailid === 0) {
      return;
    }
    if (this.purchaseOrderDetails?.length > 0) {
      const itemIndex = this.purchaseOrderDetails.findIndex(x => x.detailid == data?.detailid);
      if (itemIndex > -1) {
        this.purchaseOrderDetails[itemIndex] = data;
        return;
      } else {
        this.purchaseOrderDetails.push(data);
      }
    } else {
      this.purchaseOrderDetails.push(data);
    }
    this.updateFormProps(this.purchaseOrderDetails);
  }
  private removeItemById(id: number) {
    if (id > 0 && this.purchaseOrderDetails?.length > 0) {
      const itemIndex = this.purchaseOrderDetails.findIndex(x => x.detailid == id);
      if (itemIndex > -1) {
        this.purchaseOrderDetails.splice(itemIndex, 1);
      }
      this.updateFormProps(this.purchaseOrderDetails);
    }
  }

  private updateFormProps(data: PurchaseOrderDetails[]) {
    if (!data || data?.length === 0) {
      return;
    }
    const dataItems = data?.filter(x => x?.amount > 0);
    this._poMaster.totalquantity = dataItems?.length || 0;
    this._poMaster.subtotal = data.reduce((a, b) => a + +b?.totalPrice, 0);
    this._poMaster.freecount = data.reduce((a, b) => a + +b?.freecount, 0);
    this._poMaster.discountpercent = data.reduce((a, b) => a + +b?.discountpercent, 0) / data?.length;
    this._poMaster.discountvalue = data.reduce((a, b) => a + +b?.discountvalue, 0) / data?.length;
    this._poMaster.taxPercent = data.reduce((a, b) => a + +b?.gstPercent + b?.gstValue, 0);
    this._poMaster.taxPercent = this._poMaster.taxPercent / this._poMaster.totalquantity;
    this._poMaster.grandTotal = data.reduce((a, b) => a + +b?.amount, 0);
    this.calculateTax(data);
  }
  private calculateTax(data: PurchaseOrderDetails[]) {
    if (!data || data?.length === 0) {
      return;
    }
    const total = data[0]?.unitprice * this._poMaster.totalquantity;
    const cgstTaxPercentage = data.reduce((a, b) => a + +b?.gstPercent, 0);
    const sgstTaxPercentage = data.reduce((a, b) => a + +b?.gstValue, 0);
    let cgstPercentageValue = cgstTaxPercentage / 100;
    let sgstPercentageValue = sgstTaxPercentage / 100;
    this._poMaster.tax = total - cgstPercentageValue - sgstPercentageValue;
  }
  private loadGridList() {
    if (this.purchaseEditDataService.poMaster) {
      this._poMaster = this.purchaseEditDataService.poMaster;
    } else {
      this.purchaseOrderService.get(this.id).subscribe(data => (this._poMaster = data));
    }
    this.purchaseOrderService.getAllDetails(parseInt(this.id)).subscribe(response => {
      this.purchaseOrderDetails = response;
      this.updateFormProps(this.purchaseOrderDetails);
    });
  }
  private loadVendorDetail() {
    this.vendorManagementService.get(this.vendorId).subscribe(vendorDetail => (this._vendorDetails = vendorDetail));
  }
}
