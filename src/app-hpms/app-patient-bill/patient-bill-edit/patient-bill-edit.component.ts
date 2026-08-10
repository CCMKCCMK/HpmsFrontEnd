import { Component, Input, OnInit } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { of } from 'rxjs';
import { concatMap, filter, tap } from 'rxjs/operators';
import { PatientBillPrintModel } from '../model/patient-bill-print-model';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PatientIntrimBillPrintService } from '../services/patient-intrim-bill-print-helper-service';
import { PatientIntrimBillService } from '../services/patient-intrim-bill.service';
import { BillEntityType } from 'app-hpms/app-billing/view-bill-entity-type-config/bill-entity-type-config/model/billEntityType';
import { BillEntityTypeConfigService } from 'app-hpms/app-billing/view-bill-entity-type-config/bill-entity-type-config/service/bill-entity-type-config.service';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';

@Component({
  selector: 'hpms-patient-bill-edit',
  templateUrl: './patient-bill-edit.component.html',
  styleUrls: ['./patient-bill-edit.component.scss'],
  providers: [PatientIntrimBillService, PatientIntrimBillPrintService]
})
export class PatientBillEditComponent implements OnInit {
  @Input() set patientId(value: number) {
    this._patientId = value;
  }
  @Input() set bookingId(value: number) {
    this._bookingId = value;
  }
  @Input() set appointmentDate(value: any) {
    this._appointmentDate = value;
  }
  billEntityTypes: BillEntityType[] = [];
  patientIntrimBills: PatientIntrimBill[] = [];
  patientIntrimBill: PatientIntrimBill;
  private _patientId: number;
  private _bookingId: number;
  private _appointmentDate: any;
  private _displayModal = false;
  showAiSalesModal = false;

  toggleAiSalesModal() {
    this.showAiSalesModal = !this.showAiSalesModal;
  }
  constructor(
    private patientIntrimBillService: PatientIntrimBillService,
    private dateFieldHelperService: DateFieldHelperService,
    private patientIntrimBillPrintService: PatientIntrimBillPrintService,
    private patientRegistrationService: PatientRegistrationService,
    private billEntityTypeConfigService: BillEntityTypeConfigService,
    private confirmDialogService: ConfirmDialogService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.patientIntrimReport);
  }
  ngOnInit(): void {
    this.initilize();
  }
  addItem() {
    this.patientIntrimBill = <PatientIntrimBill>{};
    this._displayModal = true;
  }
  editItem(patientIntrimBill: PatientIntrimBill) {
    this.patientIntrimBill = patientIntrimBill;
    this._displayModal = true;
  }

  closeOnEdit($event: PatientIntrimBill) {
    if ($event) {
      this.patientIntrimBill = $event;
      this._displayModal = false;
      this.updateRowItem();
    }
  }
  get enableEdit(): boolean {
    return this._bookingId > 0 && this._appointmentDate && this.patientId > 0;
  }
  onModalClose($event) {
    this._displayModal = false;
  }
  deleteItem(item: PatientIntrimBill) {
    if (item) {
      this.confirmDialogService
        .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
        .pipe(
          filter(value => value),
          concatMap(() => this.patientIntrimBillService.delete(item?.pbid))
        )
        .subscribe(() => this.initilize());
    }
  }
  get displayModal(): boolean {
    return this._displayModal;
  }
  get hasItemsforDownload(): boolean {
    return this.patientIntrimBills?.length > 0;
  }
  get patientId() {
    return this._patientId;
  }
  get bookingId() {
    return this._bookingId;
  }
  get appointmentDate() {
    return this._appointmentDate || '';
  }
  get subTotal(): number {
    let total = 0.0;
    this.patientIntrimBills?.forEach(item => {
      total += item?.paidAmount;
    });
    return total;
  }
  download() {
    this.patientRegistrationService.get(this._patientId).subscribe(data => {
      const billDate = this.dateFieldHelperService.formatDateValue(this.patientIntrimBills[0]?.billdate);
      const printData: PatientBillPrintModel = {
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
  private resetItemProps() {
    this.patientIntrimBill = undefined;
  }
  private updateRowItem(): void {
    const item = this.patientIntrimBills?.find(x => x.etid === this.patientIntrimBill?.etid);
    if (!item) {
      this.patientIntrimBills.push(this.patientIntrimBill);
    }
    const bookingDate = this.dateFieldHelperService.formatDateValue(item.bookingdate);
    const currentAppointmentDate = this.dateFieldHelperService.formatDateValue(this._appointmentDate);
    if (bookingDate === currentAppointmentDate) {
      if (item.quantity !== this.patientIntrimBill.quantity) {
        item.quantity += this.patientIntrimBill?.quantity;
      }
      if (item.amount !== this.patientIntrimBill.amount) {
        item.amount += this.patientIntrimBill?.amount;
      }
      if (item.paidAmount !== this.patientIntrimBill.paidAmount) {
        item.paidAmount += this.patientIntrimBill?.paidAmount;
      }
      if (item.discountAmount !== this.patientIntrimBill.discountAmount) {
        item.discountAmount += this.patientIntrimBill?.discountAmount;
      }
    }
    this.resetItemProps();
  }
  private initilize() {
    this.loadBillEntityTypes()
      .pipe(concatMap(() => this.loadItemsOnInit()))
      .subscribe();
  }
  private loadItemsOnInit() {
    this.patientIntrimBills = [];
    return this.patientIntrimBillService.getAll(this._patientId, this._bookingId || 0).pipe(
      tap(response => {
        if (response?.length > 0) {
          this.patientIntrimBills = response;
          this.patientIntrimBills.forEach(item => {
            const entity = this.getEntityType(item?.etid);
            item['entitytype'] = entity?.entitytype;
            item['price'] = entity?.charge;
            item['bookingdate'] = this.dateFieldHelperService.formatDateValue(item?.bookingdate);
            item['billdate'] = this.dateFieldHelperService.formatDateValue(item?.billdate);
          });
        }
      })
    );
  }
  private getEntityType(etId: number) {
    const entity = this.billEntityTypes?.find(x => x?.etid === etId);
    return entity;
  }
}
