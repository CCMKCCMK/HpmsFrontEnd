import { Component, OnInit } from '@angular/core';
import { DischargeBillMaster } from '../discharge-bill-master/model/discharge-bill-master.model';
import { DischargeBillDetails } from './model/discharge-bill-details.model';
import { ActivatedRoute } from '@angular/router';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DischargeBillDetailService } from './service/discharge-bill-detail.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { DischargeBillMasterService } from '../discharge-bill-master/service/discharge-bill-master.service';
import { forkJoin } from 'rxjs';
import { Extension } from '@shared/extensions/extension';
import { DischargeBillPrintHelperService } from '../services/discharge-bill-print-helper.service';
import { PatientBillPrintModel } from '../model/patient-bill-print-model';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PrintAction } from '@reusables/printables/constants/print-action';

@Component({
  selector: 'hpms-discharge-bill-details',
  templateUrl: './discharge-bill-details.component.html',
  styleUrls: ['./discharge-bill-details.component.scss'],
  providers: [DischargeBillMasterService, DischargeBillDetailService]
})
export class DischargeBillDetailsComponent implements OnInit {
  dcBillDetails: DischargeBillDetails[] = [];
  dataSource: DischargeBillDetails = <DischargeBillDetails>{};
  masterId: string;
  private _dcBillMaster: DischargeBillMaster = <DischargeBillMaster>{};
  private _displayModal = false;
  private _discountvalue: number;
  private _grandTotal: number;
  private _patientId: number;
  private _bookingId: number;
  constructor(
    private route: ActivatedRoute,
    private dischargeBillMasterService: DischargeBillMasterService,
    private dischargeBillDetailService: DischargeBillDetailService,
    private confirmDialogService: ConfirmDialogService,
    private dischargeBillPrintHelperService: DischargeBillPrintHelperService
  ) {}

  ngOnInit(): void {
    this.masterId = this.route.snapshot.paramMap.get('id');
    this._patientId = parseInt(this.route.snapshot.paramMap.get('patientId'));
    this._bookingId = parseInt(this.route.snapshot.paramMap.get('bookingId'));
    this.loadGridList();
  }
  get grandTotal(): number {
    return this._grandTotal;
  }
  get discountvalue(): number {
    return this._discountvalue;
  }
  get bookingId(): number {
    return this._bookingId;
  }
  get patientId(): number {
    return this._patientId;
  }
  editDetails(data: DischargeBillDetails) {
    this.displayModal = false;
    this.dataSource = data;
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  deleteDetails(data: DischargeBillDetails) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.dischargeBillDetailService.delete(data?.id))
      )
      .subscribe(() => this.removeItemById(data?.id));
  }
  print() {
    if (this.dcBillDetails?.length === 0) {
      return;
    }
    const billDetals: PatientIntrimBill[] = [];
    this.dcBillDetails.forEach(detail => {
      billDetals.push({
        billdate: this.dcBillMaster?.billDate,
        bookingdate: this.dcBillMaster?.admissionDate,
        patientid: this.dcBillMaster?.patientId,
        etid: 0,
        pbid: 0,
        entitytype: detail?.particulars,
        amount: detail?.subTotal,
        price: detail?.rate || detail?.subTotal,
        quantity: detail?.quantity
      });
    });
    const printData: PatientBillPrintModel = {
      patientId: this.dcBillMaster?.patientId,
      contact: '',
      billNumber: this.dcBillMaster?.billNumber,
      patientName: this.dcBillMaster?.patientName,
      bookingId: this.dcBillMaster?.bookingId,
      billDate: this.dcBillMaster?.billDate,
      billTotal: this.grandTotal,
      data: billDetals
    };
    this.dischargeBillPrintHelperService.print(printData, PrintAction.download);
  }
  addNewDetails() {
    this.displayModal = false;
    this.dataSource = <DischargeBillDetails>{ masterId: 0 };
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  closeOnEdit($event: DischargeBillDetails) {
    this.displayModal = false;
    this.addItem($event);
  }
  get hasMasterDetails() {
    return Boolean(this._dcBillMaster);
  }
  get loadGridData(): boolean {
    return this.dcBillDetails?.length > 0;
  }
  set displayModal(value: boolean) {
    this._displayModal = value;
  }
  get displayModal(): boolean {
    return this._displayModal;
  }
  get dcBillMaster() {
    return this._dcBillMaster;
  }

  private addItem(data: DischargeBillDetails) {
    if (!data || data?.id === 0) {
      return;
    }
    if (this.dcBillDetails?.length > 0) {
      const itemIndex = this.dcBillDetails.findIndex(x => x.id == data?.id);
      if (itemIndex > -1) {
        this.dcBillDetails[itemIndex] = data;
        return;
      } else {
        this.dcBillDetails.push(data);
      }
    } else {
      this.dcBillDetails.push(data);
    }
    this.updateFormProps(this.dcBillDetails);
  }
  private removeItemById(id: number) {
    if (id > 0 && this.dcBillDetails?.length > 0) {
      const itemIndex = this.dcBillDetails.findIndex(x => x.id == id);
      if (itemIndex > -1) {
        this.dcBillDetails.splice(itemIndex, 1);
      }
      this.updateFormProps(this.dcBillDetails);
    }
  }

  private updateFormProps(data: DischargeBillDetails[]) {
    if (!data || data?.length === 0) {
      return;
    }
    this._discountvalue = data?.reduce((a, b) => a + +b?.discountPercent, 0);
    this._grandTotal = data?.reduce((a, b) => a + +b?.subTotal, 0);
  }

  private loadGridList() {
    forkJoin([
      this.dischargeBillMasterService.get(this.masterId),
      this.dischargeBillDetailService.getAll(parseInt(this.masterId))
    ]).subscribe(responses => {
      this._dcBillMaster = Extension.isValidObject(responses[0]) ? responses[0] : undefined;
      this.dcBillDetails = Extension.isValidObject(responses[1]) ? responses[1] : [];
      if (Extension.isValidObject(this.dcBillDetails)) {
        this.updateFormProps(this.dcBillDetails);
      }
    });
  }
}
