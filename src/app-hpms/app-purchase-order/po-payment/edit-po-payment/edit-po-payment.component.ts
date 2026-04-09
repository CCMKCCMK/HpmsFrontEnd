import { Component, EventEmitter, Inject, Input, LOCALE_ID, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { PurchaseOrderPayment } from '../model/purchase-order-payment.model';
import { PurchaseOrderPaymentService } from '../service/purchase-order-payment.service';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { PoPaymentPrintHelperService } from '../service/po-payment.print.service';
import { VendorDetails } from 'app-hpms/app-purchase-order/vendor-management/model/vendor-details.model';
import { PurchaseOrderMaster } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-master.model';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { formatNumber } from '@angular/common';

@Component({
  selector: 'hpms-edit-po-payment',
  templateUrl: './edit-po-payment.component.html',
  styleUrls: ['./edit-po-payment.component.scss'],
  providers: [PurchaseOrderPaymentService, PoPaymentPrintHelperService]
})
export class EditPoPaymentComponent implements OnInit {
  @Input() poId: number;
  @Input() poAmount: number;
  @Input() discountAmount: number;
  @Input() vendorDetails: VendorDetails;
  @Input() purchaseOrderMaster: PurchaseOrderMaster;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  paymentDate: any;
  data: PurchaseOrderPayment = <PurchaseOrderPayment>{};
  private capturedImages: any[];
  private _allowCamera = false;
  formGroup: UntypedFormGroup;
  constructor(
    @Inject(LOCALE_ID) public locale: string,
    private purchaseOrderPaymentService: PurchaseOrderPaymentService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private poPaymentPrintHelperService: PoPaymentPrintHelperService
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.editForm();
  }
  downloadInvoice() {
    this.poPaymentPrintHelperService.print(
      { purchaseOrderMaster: this.purchaseOrderMaster, purchaseOrderPayments: [this.data], vendorDetails: this.vendorDetails },
      PrintAction.print
    );
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPoPaymentForm();
  }
  editForm() {
    if (this.data?.paymentId > 0) {
      this.paymentDate = this.data?.paymentDate;
      this.formGroup.controls['paymentDate'].setValue(this.paymentDate);
      this.formGroup.controls['paymentId'].setValue(this.data?.paymentId);
      this.formGroup.controls['paidAmount'].setValue(this.data?.paidAmount);
      this.formGroup.controls['description'].setValue(this.data?.description);
    } else {
      this.formGroup.controls['paidAmount'].setValue(this.poAmount);
    }
  }

  get balanceAmountText(): string {
    const amount = this.poAmount;
    const paidAmount = this.formGroup.controls['paidAmount']?.value || 0;
    const paidBalance = parseFloat(paidAmount) - amount;
    const discountText = this.discountAmount > 0 ? ' With Discount Rupees :' + this.discountAmount : '';
    return paidBalance < 0
      ? 'Remaining amount to be paid : ' + formatNumber(Math.round(Math.abs(paidBalance)), this.locale, '1.2-2') + discountText
      : 'Remaining balance : ' + formatNumber(Math.round(paidBalance), this.locale, '1.2-2');
  }

  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PurchaseOrderPayment) {
    data.paymentId = this.data?.paymentId > 0 ? this.data.paymentId : 0;
    if (!this.formGroup.valid) {
      return;
    }
    data.poId = this.poId || null;
    data.paymentDate = this.paymentDate;
    data.paidAmount -= this.discountAmount;
    data.capturedImages = this.capturedImages || [];
    this.purchaseOrderPaymentService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  paymentDateChange($event) {
    this.paymentDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['paymentDate'].setValue($event);
    }
  }
  onCaptureItems($event) {
    this.capturedImages = $event;
    this._allowCamera = false;
  }
  openCamera() {
    this._allowCamera = true;
  }

  get allowCamera() {
    return this._allowCamera;
  }
  get displayPrint(): boolean {
    return this.data?.paymentId > 0;
  }
}
