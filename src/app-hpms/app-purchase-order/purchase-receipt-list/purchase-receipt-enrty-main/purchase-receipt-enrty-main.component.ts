import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { VendorManagementService } from 'app-hpms/app-admin/vendor-management/services/vendor-management.service';
import { VendorDetails } from 'app-hpms/app-admin/vendor-management/model/vendor-details.model';
import { PurchaseReceiptDetails } from '../model/purchase-receipt-details.model';
import { PurchaseReceiptMaster } from '../model/purchase-receipt-master.model';
import { PurchaseReceiptEditDataService } from '../services/purchase-receipt-edit-data.service';
import { PurchaseReceiptService } from '../services/purchase-receipt.service';
import { PurchaseReceiptDetailsModalResponse } from '../model/purchase-receipt-details-modal-response';
import { Drugs } from 'app-hpms/app-billing/view-drugs/drugs/model/drugs';
import { PurchaseReceiptMasterConstant } from '../constants/purchase-receipt-master.constant';
import { SnackBarService } from '@shared/services/snack.bar.service';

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
  medicineToMove: Drugs = <Drugs>{};
  modalTitle: string = '';
  private _poMaster: PurchaseReceiptMaster = <PurchaseReceiptMaster>{};
  private _vendorDetails: VendorDetails = <VendorDetails>{};
  private _displayModal = false;
  displayMoveMedicineModal = false;
  constructor(
    private route: ActivatedRoute,
    private purchaseReceiptEditDataService: PurchaseReceiptEditDataService,
    private vendorManagementService: VendorManagementService,
    private purchaseReceiptService: PurchaseReceiptService,
    private confirmDialogService: ConfirmDialogService,
    private snackBarService: SnackBarService
  ) {}
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.loadGridList();
    this.loadVendoDetail();
  }

  editItem(data: PurchaseReceiptDetails) {
    this.dataSource = data;
  }

  openMoveMedicine(data: PurchaseReceiptDetails) {
    this.displayMoveMedicineModal = false;
    this.dataSource = data;
    setTimeout(() => {
      this.displayMoveMedicineModal = true;
    }, 500);
  }

  moveMedicine() {
    if (!this.hasValidData) {
      return;
    }
    const postData = { drugs: [this.medicineToMove], purchaseReceiptDetails: [this.dataSource] };
    this.purchaseReceiptService.moveMedicineToPharmacy(postData).subscribe(() => {
      this.displayMoveMedicineModal = false;
    });
  }
  setModalTitle(medicineName: string) {
    this.modalTitle = 'Medicine ' + medicineName + ' will be moved to pharmacy';
  }
  approveItem(data: PurchaseReceiptDetails) {
    this.dataSource = data;
    this.displayModal = true;
  }
  deleteDetails(data: PurchaseReceiptDetails) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.purchaseReceiptService.delete(data?.detailid))
      )
      .subscribe(() => this.removeItemById(data?.detailid));
  }
  onModalClose($event: PurchaseReceiptDetailsModalResponse) {
    this.displayModal = false;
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
  get poMaster(): PurchaseReceiptMaster {
    return this._poMaster;
  }
  get vendorDetails(): VendorDetails {
    return this._vendorDetails;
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

  private updateFormProps(data: PurchaseReceiptDetails[]) {
    if (!data || data?.length === 0) {
      return;
    }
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
    this._poMaster = this.purchaseReceiptEditDataService.poMaster;
    this.purchaseReceiptService.getAllDetails(parseInt(this.id)).subscribe(response => {
      this.purchaseReceiptDetails = response;
      this.updateFormProps(this.purchaseReceiptDetails);
    });
  }
  private loadVendoDetail() {
    this.vendorManagementService
      .get(this.purchaseReceiptEditDataService.vendorId)
      .subscribe(vendorDetail => (this._vendorDetails = vendorDetail));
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
    return true;
  }
}
