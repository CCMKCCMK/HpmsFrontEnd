import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PurchaseOrderPayment } from '../model/purchase-order-payment.model';
import { PurchaseOrderPaymentService } from '../service/purchase-order-payment.service';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';

@Component({
  selector: 'hpms-edit-po-payment',
  templateUrl: './edit-po-payment.component.html',
  styleUrls: ['./edit-po-payment.component.scss'],
  providers: [PurchaseOrderPaymentService]
})
export class EditPoPaymentComponent implements OnInit {
  @Input() poId: number;
  @Input() poAmount: number;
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
    private routeAccessPermissionService: RouteAccessPermissionService,
    private purchaseOrderPaymentService: PurchaseOrderPaymentService,
    private hpmsFormBuilderService: HpmsFormBuilderService
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.editForm();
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
    }
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PurchaseOrderPayment) {
    if (this.data?.paymentId > 0) {
      data.paymentId = this.data.paymentId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    data.poId = this.poId || null;
    data.paymentDate = this.paymentDate;
    data.capturedImages = this.capturedImages || null;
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
}
