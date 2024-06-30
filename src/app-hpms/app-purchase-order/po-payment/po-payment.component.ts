import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PurchaseOrderPayment } from './model/purchase-order-payment.model';
import { PurchaseOrderPaymentService } from './service/purchase-order-payment.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { filter, concatMap } from 'rxjs/operators';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { ContextMenuConstants } from 'app-hpms/constants/context-menu.constants';
import { HpmsContextMenuService } from 'app-hpms/commons/services/hpms-context-menu.service';
import { PoPaymentPrintHelperService } from './service/po-payment.print.service';
import { VendorDetails } from '../vendor-management/model/vendor-details.model';
import { PurchaseOrderMaster } from '../purchase-order-list/model/purchase-order-master.model';
import { PrintAction } from '@reusables/printables/constants/print-action';

@Component({
  selector: 'hpms-po-payment',
  templateUrl: './po-payment.component.html',
  styleUrls: ['./po-payment.component.scss'],
  providers: [PurchaseOrderPaymentService, PoPaymentPrintHelperService]
})
export class PoPaymentComponent extends BaseFields implements OnInit {
  @Input() vendorDetails: VendorDetails;
  @Input() purchaseOrderMaster: PurchaseOrderMaster;
  @Input() poAmount: number;
  @Input() discountAmount: number;
  @Input() set poId(value: number) {
    this._poId = value;
  }

  contextMenuItems = [];
  allGridData: PurchaseOrderPayment[] = [];
  editItem: PurchaseOrderPayment = <PurchaseOrderPayment>{};
  displayModal: boolean = false;
  private _poId: number;
  constructor(
    private purchaseOrderPaymentService: PurchaseOrderPaymentService,
    private confirmDialogService: ConfirmDialogService,
    private snackBarService: SnackBarService,
    private hpmsContextMenuService: HpmsContextMenuService,
    private poPaymentPrintHelperService: PoPaymentPrintHelperService
  ) {
    super();
  }

  ngOnInit() {
    this.contextMenuItems = this.hpmsContextMenuService.FileManager;
    this.defineGridConfig();
    this.loadDefault();
  }
  get enableAdd(): boolean {
    if (!this.allGridData || this.allGridData?.length === 0 || !this.poAmount) {
      return true;
    }
    let paidAmountTillNow = 0.0;
    this.allGridData?.forEach(item => {
      paidAmountTillNow += item?.paidAmount;
    });
    return paidAmountTillNow <= this.poAmount;
  }
  onGridRowSelect(selectedRow: any) {
    if (!selectedRow.action) {
      return;
    }
    this.actionType = selectedRow.action;
    this.editItem = selectedRow.data as PurchaseOrderPayment;
    if (selectedRow.action === GlobalMessageConstants.action.delete) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.purchaseOrderPaymentService.delete(this.editItem.paymentId))
        )
        .subscribe(() => this.loadDefault());
      return;
    }
    if (selectedRow.action === ContextMenuConstants.Ids.DownloadFile) {
      this.downloadFile();
      return;
    }
    this.openDialog(true);
  }
  loadHospitalBlocks() {
    this.allGridData = [];
    this.purchaseOrderPaymentService.all(this._poId).subscribe(req => {
      this.allGridData = req;
    });
  }
  downloadInvoice() {
    this.poPaymentPrintHelperService.print(
      { purchaseOrderMaster: this.purchaseOrderMaster, purchaseOrderPayments: this.allGridData, vendorDetails: this.vendorDetails },
      PrintAction.print
    );
  }
  get poId() {
    return this._poId;
  }

  get balanceAmountText(): string {
    const amount = this.poAmount;
    let paidAmount = 0.0;
    this.allGridData?.forEach(x => {
      paidAmount += x?.paidAmount;
    });
    const paidBalance = paidAmount - amount;
    const discountText = this.discountAmount > 0 ? ' With Discount Rupees :' + this.discountAmount : '';

    return paidBalance < 0
      ? 'Remaining amount to be paid : ' + Math.round(Math.abs(paidBalance)) + discountText
      : 'Remaining balance : ' + Math.round(paidBalance);
  }
  openDialog(isEdit: boolean): void {
    if (!isEdit) {
      this.editItem = <PurchaseOrderPayment>{};
    }
    this.displayModal = true;
  }
  onModalClose($event) {
    this.displayModal = false;
    this.loadDefault();
  }

  private defineGridConfig() {
    this.purchaseOrderPaymentService.getGridSettings().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.loadHospitalBlocks();
  }

  private downloadFile() {
    const fileCsvPaths = this.editItem?.uploadPath;
    if (!fileCsvPaths) {
      this.snackBarService.errorNotification('', GlobalMessageConstants.message.error.fileNotFound);
      return;
    }
    var splitPath = fileCsvPaths.split(',');
    if (splitPath.length > 0) {
      splitPath.forEach(filePath => {
        if (filePath && filePath.length > 5) {
          this.purchaseOrderPaymentService.download(filePath);
        }
      });
    }
  }
}
