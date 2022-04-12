import { Component, Input, OnInit } from '@angular/core';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { BillEntityType } from 'app-hpms/app-admin/prescription-management/bill-entity-type-config/model/billEntityType';
import { BillEntityTypeConfigService } from 'app-hpms/app-admin/prescription-management/bill-entity-type-config/service/bill-entity-type-config.service';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PatientIntrimBillService } from '../services/patient-intrim-bill.service';

@Component({
  selector: 'hpms-patient-bill-edit',
  templateUrl: './patient-bill-edit.component.html',
  styleUrls: ['./patient-bill-edit.component.scss'],
  providers: [PatientIntrimBillService, BillEntityTypeConfigService]
})
export class PatientBillEditComponent {
  @Input() set patientId(value: number) {
    this._patientId = value;
  }
  @Input() set appointmentDate(value: any) {
    this._appointmentDate = value;
    this.loadItemsOnInit();
  }
  billEntityTypes: BillEntityType[] = [];
  patientIntrimBills: PatientIntrimBill[] = [];
  selectedBillEntityType: BillEntityType;
  newPatientIntrimBill: PatientIntrimBill;
  quantity: number;
  price: number;
  amount: number;
  private _patientId: number;
  private _appointmentDate: any;
  constructor(
    private patientIntrimBillService: PatientIntrimBillService,
    private billEntityTypeConfigService: BillEntityTypeConfigService,
    private fieldHelperService: FieldHelperService
  ) {}

  loadBillEntityTypes() {
    this.billEntityTypeConfigService.getAll().subscribe(response => (this.billEntityTypes = response));
  }
  OnSelectedEntityChange($event: BillEntityType) {
    this.selectedBillEntityType = $event;
    if ($event) {
      this.price = $event?.charge;
      this.calculateAmount();
    }
  }
  addItem() {
    if (!this.hasAlreadyEntityAdded) {
      this.updateRowItem();
      this.patientIntrimBillService.save(this.newPatientIntrimBill).subscribe(() => this.updateRowAfterPost());
    }
  }
  removeItem($index) {
    if ($index > -1) {
      const removeItemId = this.patientIntrimBills[$index]?.pbid;
      this.patientIntrimBillService.delete(removeItemId).subscribe(() => {
        this.patientIntrimBills.splice($index, 1);
      });
    }
  }
  calculateAmount() {
    if (this.selectedBillEntityType?.charge && this.quantity > 0) {
      const amount = this.selectedBillEntityType?.charge * this.quantity;
      this.amount = amount;
    }
  }
  private updateRowAfterPost() {
    this.patientIntrimBills.push(this.newPatientIntrimBill);
    this.resetItemProps();
  }
  private get hasAlreadyEntityAdded(): boolean {
    const hasItem = this.patientIntrimBills?.some(x => x.etid === this.selectedBillEntityType?.etid);
    return hasItem;
  }
  private resetItemProps() {
    this.quantity = 0;
    this.price = 0;
    this.amount = 0;
    this.selectedBillEntityType = undefined;
    this.newPatientIntrimBill = undefined;
  }
  private updateRowItem(): void {
    this.newPatientIntrimBill = {
      amount: this.amount,
      entitytype: this.selectedBillEntityType?.entitytype,
      billdate: this.fieldHelperService.formatDateValue(new Date()),
      bookingdate: this._appointmentDate,
      etid: this.selectedBillEntityType?.etid,
      patientid: this._patientId,
      pbid: 0,
      quantity: this.quantity,
      price: this.price
    };
  }
  private loadItemsOnInit() {
    this.patientIntrimBillService.getAll(this.patientId, this._appointmentDate).subscribe(response => {
      if (response?.length > 0) {
        this.patientIntrimBills = response;
      }
    });
  }
}
