import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter, tap } from 'rxjs/operators';
import { VendorManagementService } from 'app-hpms/app-purchase-order/vendor-management/services/vendor-management.service';
import { VendorDetails } from 'app-hpms/app-purchase-order/vendor-management/model/vendor-details.model';
import { PurchaseReceiptDetails } from '../model/purchase-receipt-details.model';
import { PurchaseReceiptService } from '../services/purchase-receipt.service';
import { PurchaseReceiptDetailsModalResponse } from '../model/purchase-receipt-details-modal-response';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { PurchaseReceiptMasterConstant } from '../constants/purchase-receipt-master.constant';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PurchaseOrderService } from 'app-hpms/app-purchase-order/purchase-order-list/services/purchase-order.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { forkJoin, from } from 'rxjs';
import { Extension } from '@shared/extensions/extension';
import { PurchaseOrderMaster } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-master.model';

@Component({
  selector: 'hpms-purchase-receipt-enrty-main',
  templateUrl: './purchase-receipt-enrty-main.component.html',
  styleUrls: ['./purchase-receipt-enrty-main.component.scss'],
  providers: [VendorManagementService]
})
export class PurchaseReceiptEnrtyMainComponent implements OnInit {
  purchaseReceiptDetails: PurchaseReceiptDetails[] = [];
  dataSource: PurchaseReceiptDetails = <PurchaseReceiptDetails>{};
  id: string;
  vendorId: string;
  medicineToMove: Drugs = <Drugs>{};
  moveMedicineModalTitle: string = '';
  private _poMaster: PurchaseOrderMaster = <PurchaseOrderMaster>{};
  private _vendorDetails: VendorDetails = <VendorDetails>{};
  private _displayModal = false;
  displayMoveMedicineModal = false;
  constructor(
    private route: ActivatedRoute,
    private vendorManagementService: VendorManagementService,
    private purchaseReceiptService: PurchaseReceiptService,
    private confirmDialogService: ConfirmDialogService,
    private snackBarService: SnackBarService,
    private purchaseOrderService: PurchaseOrderService,
    private fieldHelperService: FieldHelperService
  ) {}
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.vendorId = this.route.snapshot.paramMap.get('vendorId');
    this.loadGridList().subscribe();
  }

  editItem(data: PurchaseReceiptDetails) {
    this.displayModal = false;
    this.dataSource = data;
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }

  get enablePayment(): boolean {
    return this.poMaster.poid > 0 && this.poMaster?.grandTotal > 0;
  }
  openMoveMedicine(data: PurchaseReceiptDetails) {
    this.displayMoveMedicineModal = false;
    this.dataSource = data;
    this.medicineToMove.movedMedicine = data?.quantity;
    this.medicineToMove.drugId = data?.drugid;
    this.medicineToMove.drugName = data?.drugname;
    this.medicineToMove.batchno = data?.batchno;
    this.medicineToMove.rackNumber = data?.rackNumber;
    this.medicineToMove.buyingPrice = data?.unitprice;
    this.medicineToMove.manufactureDate = this.fieldHelperService.formatDateValue(data?.manufacturedate);
    this.medicineToMove.expiryDate = this.fieldHelperService.formatDateValue(data.expirydate);
    this.medicineToMove.orderDate = this.fieldHelperService.formatDateValue(new Date());
    this.medicineToMove.vendorid = parseInt(this.vendorId);
    const postData = { drugs: this.medicineToMove, purchaseReceiptDetails: this.dataSource };
    this.purchaseReceiptService.getMoveMedicineQuantity(postData).subscribe(quantity => {
      const originalQty = quantity - data?.freecount;
      this.medicineToMove.sellingPrice = data?.mrp / originalQty;
      this.setModalTitle();
      this.displayMoveMedicineModal = true;
    });
  }

  moveMedicine() {
    if (!this.hasValidData) {
      return;
    }
    const postData = { drugs: this.medicineToMove, purchaseReceiptDetails: this.dataSource };
    this.purchaseReceiptService
      .moveMedicineToPharmacy(postData)
      .pipe(concatMap(() => this.loadGridList()))
      .subscribe(() => {
        this.displayMoveMedicineModal = false;
      });
  }
  setModalTitle() {
    const totalQuantity = this.dataSource?.quantity;
    this.moveMedicineModalTitle =
      this.dataSource?.drugname + '  ( Available Quantity : ' + totalQuantity + ' ) - Free Count ( ' + this.dataSource?.freecount + ' )';
  }
  approveAllItems() {
    this.confirmDialogService
      .confirmDialog('Approve All Item', 'Are you sure to approve all purchase order !')
      .pipe(
        filter(value => value),
        concatMap(() => this.approveAllReceiptItems())
      )
      .subscribe();
  }
  approveItem(data: PurchaseReceiptDetails) {
    if (!data?.isMovedToReceipt) {
      data.detailid = 0;
    }
    this.dataSource = data;
    this.confirmDialogService
      .confirmDialog('Approve Item', 'Are you sure to approve item !')
      .pipe(
        filter(value => value),
        concatMap(() => this.purchaseReceiptService.saveDetail(data))
      )
      .subscribe(responseData => this.updateReceiptsOnUpdate(responseData));
  }
  deleteDetails(data: PurchaseReceiptDetails) {
    if (!data) {
      return;
    }
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.purchaseReceiptService.deleteDetail(data?.detailid))
      )
      .subscribe(() => this.loadGridList());
  }
  onModalClose($event: PurchaseReceiptDetailsModalResponse) {
    this.displayModal = false;
    this.updateReceiptsOnUpdate($event.purchaseReceiptDetails);
  }
  onModalMoveMedicineClose($event) {
    this.displayMoveMedicineModal = false;
  }
  get allItemsMoved(): boolean {
    const allItemsMoved = this.purchaseReceiptDetails?.filter(x => x?.isMovedToReceipt);
    return this.purchaseReceiptDetails?.length === allItemsMoved?.length;
  }
  get receiptStatus(): string {
    return this.allItemsMoved ? 'Approved' : 'Draft';
  }
  get loadGridData(): boolean {
    return this.purchaseReceiptDetails?.length > 0;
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
  private approveAllReceiptItems() {
    return from(this.purchaseReceiptDetails).pipe(
      concatMap(data => {
        data.detailid = 0;
        return this.purchaseReceiptService.saveDetail(data);
      }),
      tap(responseData => this.updateReceiptsOnUpdate(responseData))
    );
  }
  private removeItemById(id: number) {
    if (this.purchaseReceiptDetails?.length > 0) {
      const itemIndex = this.purchaseReceiptDetails.findIndex(x => x.detailid == id);
      if (itemIndex > -1) {
        this.purchaseReceiptDetails.splice(itemIndex, 1);
      }
      this.updateFormProps(this.purchaseReceiptDetails);
    }
  }
  private updateReceiptsOnUpdate(data: PurchaseReceiptDetails) {
    if (this.purchaseReceiptDetails?.length > 0) {
      this.purchaseReceiptDetails.forEach(x => {
        if (x?.batchno === data?.batchno && x?.drugid === data?.drugid) {
          x.isMovedToReceipt = true;
        }
      });
    }
  }

  private updateFormProps(data: PurchaseReceiptDetails[]) {
    if (!data || data?.length === 0) {
      return;
    }
    data?.forEach(x => {
      x = this.getUpdatedReceiptDetails(x);
    });
    const dataItems = data?.filter(x => x?.amount > 0);
    this._poMaster.totalquantity = dataItems?.length || 0;
    this._poMaster.subtotal = data.reduce((a, b) => a + +b?.totalPrice, 0);
    this._poMaster.freecount = data.reduce((a, b) => a + +b?.freecount, 0);
    this._poMaster.discountpercent = data.reduce((a, b) => a + +b?.discountpercent, 0);
    this._poMaster.discountvalue = data.reduce((a, b) => a + +b?.discountvalue, 0);
    this._poMaster.tax = data.reduce((a, b) => a + +b?.gstValue, 0);
    this._poMaster.taxPercent = data.reduce((a, b) => a + +b?.gstPercent, 0);
    this._poMaster.taxPercent = this._poMaster.taxPercent / this._poMaster.totalquantity;
    this._poMaster.grandTotal = data.reduce((a, b) => a + +b?.amount, 0);
  }
  private loadGridList() {
    this.purchaseReceiptDetails = [];
    const purchaseId = parseInt(this.id);
    return forkJoin([
      this.purchaseOrderService.getAllDetailsForReceipts(purchaseId),
      this.purchaseReceiptService.getAllDetails(purchaseId),
      this.purchaseOrderService.get(this.id),
      this.vendorManagementService.get(this.vendorId)
    ]).pipe(
      tap(responseArr => {
        const poDetails = Extension.isValidObject(responseArr[0]) ? responseArr[0] : [];
        const poReceiptDetails = Extension.isValidObject(responseArr[1]) ? responseArr[1] : [];
        this._poMaster = Extension.isValidObject(responseArr[2]) ? responseArr[2] : <PurchaseOrderMaster>{};
        this._vendorDetails = Extension.isValidObject(responseArr[3]) ? responseArr[3] : <VendorDetails>{};

        if (poDetails?.length === poReceiptDetails?.length) {
          this.purchaseReceiptDetails = poReceiptDetails;
          this.updateFormProps(this.purchaseReceiptDetails);
          return;
        }
        if (poDetails?.length > 0 && poReceiptDetails?.length > 0) {
          this.purchaseReceiptDetails = poReceiptDetails;
          poDetails.forEach(item => {
            const hasItem = this.purchaseReceiptDetails?.find(x => x?.purchaseOrderRefId === item?.detailid);
            if (!hasItem) {
              item.purchaseOrderRefId = item.detailid;
              item.detailid = 0;
              this.purchaseReceiptDetails.push(item);
            }
          });

          this.updateFormProps(this.purchaseReceiptDetails);
          return;
        }
        if (poDetails?.length > 0 && poReceiptDetails?.length === 0) {
          poDetails.forEach(item => {
            item.detailid = 0;
          });
          this.purchaseReceiptDetails = poDetails;
          this.updateFormProps(this.purchaseReceiptDetails);
        }
      })
    );
  }
  private get hasValidData(): boolean {
    if (!this.medicineToMove.movedMedicine || this.medicineToMove.movedMedicine <= 0) {
      this.snackBarService.errorNotification('Medicine', PurchaseReceiptMasterConstant.message.error.invalidMovedQuantity);
      return false;
    }
    if (!this.medicineToMove.rackNumber) {
      this.snackBarService.errorNotification('Medicine', PurchaseReceiptMasterConstant.message.error.invalidRackNumber);
      return false;
    }
    if (!(this.medicineToMove?.movedMedicine <= this.dataSource?.quantity)) {
      const errorMsg = PurchaseReceiptMasterConstant.message.error.excessMovedQuantity + this.dataSource?.quantity;
      this.snackBarService.errorNotification('Medicine', errorMsg);
      return false;
    }
    return true;
  }
  private getUpdatedReceiptDetails(data: PurchaseReceiptDetails) {
    if ((!data?.detailid || data?.detailid === 0) && data?.freecount > 0) {
      data.quantity += data.freecount;
    }
    return data;
  }
}
