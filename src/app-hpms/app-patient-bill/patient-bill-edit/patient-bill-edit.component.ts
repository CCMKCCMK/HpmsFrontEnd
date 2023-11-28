import { Component, Input, OnInit } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { from, of } from 'rxjs';
import { concatMap, tap } from 'rxjs/operators';
import { PatientIntrimBillPrint } from '../model/patient-intrim-bill-print-model';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PatientIntrimBillPrintService } from '../services/patient-intrim-bill-print-helper-service';
import { PatientIntrimBillService } from '../services/patient-intrim-bill.service';
import { BillEntityTypeConfigService } from 'app-hpms/app-admin/view-bill-entity-type-config/bill-entity-type-config/service/bill-entity-type-config.service';
import { BillEntityType } from 'app-hpms/app-admin/view-bill-entity-type-config/bill-entity-type-config/model/billEntityType';

@Component({
  selector: 'hpms-patient-bill-edit',
  templateUrl: './patient-bill-edit.component.html',
  styleUrls: ['./patient-bill-edit.component.scss'],
  providers: [PatientIntrimBillService, BillEntityTypeConfigService, PatientIntrimBillPrintService]
})
export class PatientBillEditComponent implements OnInit {
  @Input() set patientId(value: number) {
    this._patientId = value;
  }
  @Input() set bookingId(value: number) {
    this._bookingId = value;
    this.loadItemsOnInit();
  }
  @Input() set appointmentDate(value: any) {
    this._appointmentDate = value;
  }
  billEntityTypes: BillEntityType[] = [];
  patientIntrimBills: PatientIntrimBill[] = [];
  selectedBillEntityType: BillEntityType;
  newPatientIntrimBill: PatientIntrimBill;
  quantity: number = 1;
  price: number;
  amount: number;
  discountAmount?: number = 0;
  paidAmount?: number = 0;
  private _patientId: number;
  private _bookingId: number;
  private _appointmentDate: any;
  constructor(
    private patientIntrimBillService: PatientIntrimBillService,
    private billEntityTypeConfigService: BillEntityTypeConfigService,
    private fieldHelperService: FieldHelperService,
    private patientIntrimBillPrintService: PatientIntrimBillPrintService,
    private patientRegistrationService: PatientRegistrationService,
    private snackBarService: SnackBarService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientIntrimReport);
  }
  ngOnInit(): void {
    this.loadBillEntityTypes().subscribe();
  }
  OnSelectedEntityChange($event: BillEntityType) {
    this.selectedBillEntityType = $event;
    if ($event) {
      this.price = $event?.charge;
      this.calculateAmount();
    }
  }
  addItem() {
    if (this.hasAlreadyEntityAdded) {
      this.snackBarService.errorNotification('Item', GlobalMessageConstants.message.error.itemExists);
      return;
    }
    const hasValue = this.quantity > 0 && this.price > 0;
    if (hasValue) {
      this.updateRowItem();
    }
  }
  saveBill() {
    const patientIntrimBills = this.patientIntrimBills?.filter(x => x?.pbid === 0);
    if (patientIntrimBills?.length > 0) {
      from(patientIntrimBills)
        .pipe(
          concatMap(newPatientIntrimBill => this.patientIntrimBillService.save(newPatientIntrimBill)),
          tap(billId => this.updateRowAfterPost(billId))
        )
        .subscribe();
    }
  }
  removeItem($index) {
    if ($index > -1 && this.patientIntrimBills?.length > 0) {
      this.patientIntrimBills?.splice($index, 1);
    }
  }
  deleteItem($index) {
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
  get hasItemsforSave(): boolean {
    return this.patientIntrimBills?.length > 0 && this.patientIntrimBills?.some(x => x?.pbid === 0);
  }
  get subTotal(): number {
    let total = 0.0;
    this.patientIntrimBills?.forEach(item => {
      total += item?.amount;
    });
    return total;
  }
  download() {
    this.patientRegistrationService.get(this._patientId).subscribe(data => {
      const billDate = this.patientIntrimBills[0]?.billdate;
      const printData: PatientIntrimBillPrint = {
        patientId: this._patientId,
        contact: data.contact,
        patientName: data.patientname,
        bookingId: this._bookingId,
        billDate: billDate,
        billTotal: this.subTotal,
        data: this.patientIntrimBills
      };
      this.patientIntrimBillPrintService.print(printData, PrintAction.download);
    });
  }
  private updateRowAfterPost(billId: number) {
    this.patientIntrimBills.forEach(billItem => {
      billItem.pbid = billId;
    });
  }
  private get hasAlreadyEntityAdded(): boolean {
    const item = this.patientIntrimBills?.find(x => x.etid === this.selectedBillEntityType?.etid);
    if (!item) {
      return false;
    }
    const bookingDate = this.fieldHelperService.formatDateValue(item.bookingdate);
    const currentAppointmentDate = this.fieldHelperService.formatDateValue(this._appointmentDate);
    return bookingDate === currentAppointmentDate;
  }
  private resetItemProps() {
    this.quantity = 0;
    this.amount = 0;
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
      price: this.price,
      bookingId: this._bookingId,
      discountAmount: this.discountAmount,
      paidAmount: this.paidAmount
    };
    this.patientIntrimBills.push(this.newPatientIntrimBill);
    this.resetItemProps();
  }
  private loadItemsOnInit() {
    this.loadBillEntityTypes()
      .pipe(concatMap(() => this.patientIntrimBillService.getAll(this._patientId, this._bookingId)))
      .subscribe(response => {
        if (response?.length > 0) {
          this.patientIntrimBills = response;
          this.patientIntrimBills.forEach(item => {
            const entity = this.getEntityType(item?.etid);
            item['entitytype'] = entity?.entitytype;
            item['price'] = entity?.charge;
            item['quantity'] = this.getQuantity(entity, item?.amount);
          });
        }
      });
  }

  private loadBillEntityTypes() {
    if (this.billEntityTypes?.length > 0) {
      return of(this.billEntityTypes);
    }
    return this.billEntityTypeConfigService.getAll().pipe(
      tap(response => {
        this.billEntityTypes = response;
      })
    );
  }
  private getEntityType(etId: number) {
    const entity = this.billEntityTypes?.find(x => x?.etid === etId);
    return entity;
  }
  private getQuantity(entity: BillEntityType, amount?: number) {
    const price = entity?.charge || 1;
    const quantity = amount / price;
    return quantity;
  }
}
