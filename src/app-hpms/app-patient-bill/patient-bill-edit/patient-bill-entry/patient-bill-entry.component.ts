import { Component, EventEmitter, Inject, Input, LOCALE_ID, Output } from '@angular/core';
import { formatNumber } from '@angular/common';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { BillEntityType } from 'app-hpms/app-billing/view-bill-entity-type-config/bill-entity-type-config/model/billEntityType';
import { PatientIntrimBill } from 'app-hpms/app-patient-bill/model/patient-intrim-bill.model';
import { PatientIntrimBillService } from 'app-hpms/app-patient-bill/services/patient-intrim-bill.service';

@Component({
  selector: 'hpms-patient-bill-entry',
  templateUrl: './patient-bill-entry.component.html',
  styleUrls: ['./patient-bill-entry.component.scss']
})
export class PatientBillEntryComponent {
  @Input() patientId: number;
  @Input() bookingId: number;
  @Input() appointmentDate: any;
  @Input() set billEntityTypes(value: BillEntityType[]) {
    this._billEntityTypes = value;
  }
  @Input() set dataSource(data: PatientIntrimBill) {
    this._dataSource = data;
    this.initilizeForm();
  }
  @Output() closeOnEdit = new EventEmitter();
  formGroup!: UntypedFormGroup;
  selectedBillEntityType!: BillEntityType;
  defaultSelectedEntityType!: number;
  private _billEntityTypes: BillEntityType[] = [];
  private _dataSource!: PatientIntrimBill;
  private _loadForm = false;
  constructor(
    @Inject(LOCALE_ID) public locale: string,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private dateFieldHelperService: DateFieldHelperService,
    private patientIntrimBillService: PatientIntrimBillService
  ) {}
  onSubmit(data: PatientIntrimBill) {
    if (this.dataSource?.pbid > 0) {
      data.pbid = this.dataSource.pbid;
    }
    data.patientid = this.patientId;
    data.bookingId = this.bookingId;
    data['entitytype'] = this.selectedBillEntityType?.entitytype;
    data.bookingdate = this.appointmentDate;
    data.etid = this.selectedBillEntityType?.etid || this.dataSource?.etid;
    if (!this.formGroup.valid || !this.patientIntrimBillService.isValidBillItem(this.formGroup.controls['etid']?.valid)) {
      return;
    }
    this.patientIntrimBillService.save(data).subscribe(pbid => {
      data.pbid = pbid;
      this.closeOnEdit.emit(data);
    });
  }
  OnSelectedEntityChange($event: BillEntityType) {
    this.selectedBillEntityType = $event;
    if ($event) {
      this.formGroup.controls['etid'].setValue(this.selectedBillEntityType?.etid);
      this.formGroup.controls['price'].setValue(this.selectedBillEntityType?.charge);
      this.calculateAmount();
    }
  }
  get dataSource() {
    return this._dataSource;
  }
  get billEntityTypes() {
    return this._billEntityTypes;
  }

  get allowSave() {
    const paidAmount = this.formGroup.controls['paidAmount']?.value;
    return paidAmount && paidAmount > 0 ? undefined : 'disabled';
  }
  get balanceAmountText(): string {
    const amount = this.formGroup.controls['amount']?.value;
    const paidAmount = this.formGroup.controls['paidAmount']?.value;
    const paidBalance = parseFloat(paidAmount) - parseFloat(amount);
    if (isNaN(paidBalance)) {
      return 'Remaining amount to be paid : ' + formatNumber(amount, this.locale, '1.2-2');
    }
    return paidBalance < 0
      ? 'Remaining amount to be paid : ' + formatNumber(Math.round(Math.abs(paidBalance)), this.locale, '1.2-2')
      : 'Remaining balance : ' + formatNumber(Math.round(paidBalance), this.locale, '1.2-2');
  }
  get loadForm(): boolean {
    return this._loadForm;
  }

  calculateAmount() {
    const quantity = this.formGroup.controls['quantity']?.value;
    const discountAmount = this.formGroup.controls['discountAmount']?.value;
    if (this.selectedBillEntityType?.charge && quantity > 0) {
      const charge = this.selectedBillEntityType?.charge;
      let amount = charge * quantity;
      if (discountAmount > 0) {
        amount = (charge - discountAmount) * quantity;
      }
      this.formGroup.controls['amount'].setValue(amount);
    }
  }
  private initilizeForm() {
    this._loadForm = false;
    this.createForm();
    if (this.dataSource?.pbid > 0) {
      setTimeout(() => {
        this.editDataForm();
      }, 500);
    }
    this._loadForm = true;
  }
  private createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientInterimBillForm();
  }

  private editDataForm() {
    this.formGroup.controls['pbid'].setValue(this.dataSource?.pbid);
    this.formGroup.controls['patientid'].setValue(this.patientId);
    this.formGroup.controls['bookingId'].setValue(this.bookingId);
    this.defaultSelectedEntityType = this.dataSource?.etid;
    this.selectedBillEntityType = this.billEntityTypes?.find(x => x?.etid === this.dataSource?.etid);
    this.formGroup.controls['etid'].setValue(this.dataSource?.etid);
    this.formGroup.controls['quantity'].setValue(this.dataSource?.quantity);
    this.formGroup.controls['price'].setValue(this.dataSource?.price);
    this.formGroup.controls['discountAmount'].setValue(this.dataSource?.discountAmount);
    this.formGroup.controls['amount'].setValue(this.dataSource?.amount);
    this.formGroup.controls['paidAmount'].setValue(this.dataSource?.paidAmount);
    this.dataSource.bookingdate = this.dateFieldHelperService.formatDateValue(this.dataSource.bookingdate);
    this.formGroup.controls['bookingdate'].setValue(this.dataSource?.bookingdate);
  }
}
