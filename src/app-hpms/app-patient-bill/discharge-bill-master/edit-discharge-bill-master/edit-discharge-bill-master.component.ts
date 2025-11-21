import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { DischargeBillMaster } from '../model/discharge-bill-master.model';
import { DischargeBillMasterService } from '../service/discharge-bill-master.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Component({
  selector: 'hpms-edit-discharge-bill-master',
  templateUrl: './edit-discharge-bill-master.component.html',
  styleUrls: ['./edit-discharge-bill-master.component.scss'],
  providers: [DischargeBillMasterService]
})
export class EditDischargeBillMasterComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: DischargeBillMaster = <DischargeBillMaster>{};

  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Input() set patientId(value: number) {
    this._patientId = value;
  }
  @Input() set bookingId(value: number) {
    this._bookingId = value;
  }
  private _patientId: number;
  private _bookingId: number;
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private dischargeBillMasterService: DischargeBillMasterService,
    private dateFieldHelperService: DateFieldHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.dischargeBill);
  }
  get patientId(): number {
    return this._patientId;
  }
  get bookingId(): number {
    return this._bookingId;
  }
  ngOnInit(): void {
    this.createForm();
    this.loadDefaults();
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDischargeBillMaster();
    this.formGroup.controls['patientId'].setValue(this.patientId);
    this.formGroup.controls['bookingId'].setValue(this.bookingId);
  }
  billDateChange($event) {
    if (this.formGroup?.controls) {
      this.formGroup.controls['billDate'].setValue($event);
    }
  }
  editDataForm() {
    this.formGroup.controls['id'].setValue(this.data?.id);
    this.formGroup.controls['insuranceProvider'].setValue(this.data?.insuranceProvider);
    this.formGroup.controls['insuranceProviderContact'].setValue(this.data?.insuranceProviderContact);
    this.formGroup.controls['insuranceRefNumber'].setValue(this.data?.insuranceRefNumber);
    this.formGroup.controls['insuranceTransactionId'].setValue(this.data?.insuranceTransactionId);
    this.formGroup.controls['insuranceAmount'].setValue(this.data?.insuranceAmount);
    this.data.billDate = this.dateFieldHelperService.formatDateValue(this.data?.billDate);
    this.formGroup.controls['billDate'].setValue(this.data?.billDate);
    this.data.admissionDate = this.dateFieldHelperService.formatDateValue(this.data?.admissionDate);
    this.formGroup.controls['admissionDate'].setValue(this.data.admissionDate);
    this.data.dischargeDate = this.dateFieldHelperService.formatDateValue(this.data?.dischargeDate);
    this.formGroup.controls['dischargeDate'].setValue(this.data?.dischargeDate);
    this.formGroup.controls['billNumber'].setValue(this.data?.billNumber);
    this.formGroup.controls['billAmount'].setValue(this.data?.billAmount);
    this.formGroup.controls['paidAmount'].setValue(this.data?.paidAmount);
    this.formGroup.controls['transactionRef'].setValue(this.data?.transactionRef);
    this.formGroup.controls['discountPercent'].setValue(this.data?.discountPercent);
    this.formGroup.controls['discountAmount'].setValue(this.data?.discountAmount);
    this.formGroup.controls['billAmountWithDiscount'].setValue(this.data?.billAmountWithDiscount);
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  get hasBillAmount(): boolean {
    return this.data?.billAmount > 0;
  }
  onSubmit(data: DischargeBillMaster) {
    if (this.data?.id > 0) {
      data.id = this.data.id;
    }
    data.patientId = this.patientId;
    data.bookingId = this.bookingId;
    if (!this.formGroup.valid) {
      return;
    }
    this.dischargeBillMasterService.save(data).subscribe(id => {
      data.id = id;
      this.data = data;
      this.redirectToDetails();
    });
  }

  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
  private redirectToDetails() {
    this.dischargeBillMasterService.redirectToDetail(this.data?.id, this.patientId, this.bookingId);
  }
}
