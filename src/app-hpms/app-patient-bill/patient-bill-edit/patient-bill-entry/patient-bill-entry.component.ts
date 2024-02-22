import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BillEntityType } from 'app-hpms/app-admin/view-bill-entity-type-config/bill-entity-type-config/model/billEntityType';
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
  @Output() closeEdit = new EventEmitter<boolean>();
  formGroup: UntypedFormGroup;
  selectedBillEntityType: BillEntityType;
  private _billEntityTypes: BillEntityType[] = [];
  private _dataSource: PatientIntrimBill;

  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private fieldHelperService: FieldHelperService,
    private patientIntrimBillService: PatientIntrimBillService
  ) {}
  onSubmit(data: PatientIntrimBill) {
    if (this.dataSource?.pbid > 0) {
      data.pbid = this.dataSource.pbid;
    }
    data.patientid = this.patientId;
    data.bookingId = this.bookingId;
    data.bookingdate = this.appointmentDate;
    if (!this.formGroup.valid) {
      return;
    }
    this.patientIntrimBillService.save(this.dataSource).subscribe(updatedData => {
      this.closeEdit.emit(updatedData);
    });
  }
  OnSelectedEntityChange($event: BillEntityType) {
    this.selectedBillEntityType = $event;
    if ($event) {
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
    this.createForm();
    if (this.dataSource?.pbid > 0) {
      this.editDataForm();
    }
  }
  private createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientInterimBillForm();
  }

  private editDataForm() {
    this.formGroup.controls['pbid'].setValue(this.dataSource?.pbid);
    this.formGroup.controls['patientId'].setValue(this.patientId);
    this.formGroup.controls['bookingId'].setValue(this.bookingId);
    this.formGroup.controls['entitytype'].setValue(this.dataSource?.entitytype);
    this.formGroup.controls['quantity'].setValue(this.dataSource?.quantity);
    this.formGroup.controls['price'].setValue(this.dataSource?.price);
    this.formGroup.controls['discountAmount'].setValue(this.dataSource?.discountAmount);
    this.formGroup.controls['amount'].setValue(this.dataSource?.amount);
    this.formGroup.controls['paidAmount'].setValue(this.dataSource?.paidAmount);
    this.dataSource.bookingdate = this.fieldHelperService.formatDateValue(this.dataSource.bookingdate);
    this.formGroup.controls['bookingdate'].setValue(this.dataSource?.bookingdate);
  }
}
