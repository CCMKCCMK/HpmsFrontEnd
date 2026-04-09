import { Component, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { DrugDosage } from 'app-hpms/app-billing/model/drug-dosage.model';
import { DrugDosageService } from 'app-hpms/app-billing/services/drug-dosage.service';
import { forkJoin, Subscription } from 'rxjs';
import { MedicineMaster } from '../../medicine-list/model/medicine-master.model';
import { MedicineMasterService } from '../../medicine-list/services/medicine-master.service';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { SelectedPurchaseOrderDetail } from '../model/selected-purchase-order-detail.model';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { PurchaseOrderService } from '../services/purchase-order.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PoDetailsModalResponse } from '../model/podetails-modal-response';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { concatMap, filter } from 'rxjs/operators';
@Component({
  selector: 'hpms-purchase-order-details-entry',
  templateUrl: './purchase-order-details-entry.component.html',
  styleUrls: ['./purchase-order-details-entry.component.scss'],
  providers: [MedicineMasterService, DrugDosageService]
})
export class PurchaseOrderDetailsEntryComponent implements OnInit, OnDestroy {
  @Input() set discountPercentage(value: number) {
    this._discountPercentage = value;
  }
  @Input() set dataSource(value: PurchaseOrderDetails) {
    this._dataSource = value;
  }
  @Output() closeEdit = new EventEmitter<PoDetailsModalResponse>();
  formGroup!: UntypedFormGroup;
  allMedicines!: MedicineMaster[];
  selectedRowItem: SelectedPurchaseOrderDetail = <SelectedPurchaseOrderDetail>{};
  allDosages: DrugDosage[] = [];
  private stockCountInfo: string[] = [];
  private _loadDetails = false;
  private subscription!: Subscription;
  private _dataSource: PurchaseOrderDetails = <PurchaseOrderDetails>{};
  private _discountPercentage!: number;
  private isTaxIncludedInTotalBillAmount: boolean = false;
  constructor(
    private medicineMasterService: MedicineMasterService,
    private drugDosageService: DrugDosageService,
    private dateFieldHelperService: DateFieldHelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private purchaseOrderService: PurchaseOrderService,
    private snackBarService: SnackBarService,
    private confirmDialogService: ConfirmDialogService
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.loadDefaults();
  }
  calculateRowDataValues() {
    this.setTotalAndDiscountPrice();
    this.updateBreakUpPrice();
    this.updateGstAndTotal();
  }

  updateBreakUpPrice() {
    const mrp = this.formGroup?.controls?.mrp?.value;
    const conversionFactor = this.formGroup?.controls?.conversionfactor?.value;
    if (!mrp || !conversionFactor || mrp <= 0 || conversionFactor <= 0) {
      return;
    }
    let breakupprice = mrp / conversionFactor;
    breakupprice = parseFloat(breakupprice.toFixed(2));
    this.formGroup?.controls?.breakupprice.setValue(breakupprice);
  }
  get loadDetails(): boolean {
    return this._loadDetails;
  }
  get isEdit(): boolean {
    return this?.dataSource?.detailid > 0;
  }
  get dataSource(): PurchaseOrderDetails {
    return this._dataSource;
  }
  get discountPercentage(): number {
    return this._discountPercentage;
  }
  OnSelectedMedicineChange($event: MedicineMaster) {
    if ($event) {
      this.formGroup.controls.drugid.setValue($event?.mid);
      this.formGroup.controls.drugname.setValue($event?.medicinename);
      this.getStockCountInfo($event?.medicinename);
    }
  }
  getStockCountInfo(medicineName: string) {
    this.purchaseOrderService.getStockCountInfo(medicineName).subscribe(x => (this.stockCountInfo = x));
  }
  get stockCountToolTipArray(): string[] {
    return this.stockCountInfo || [];
  }

  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  manufactureDateChange($event) {
    this.formGroup.controls['manufacturedate'].setValue($event);
  }
  expiryDateChange($event) {
    this.formGroup.controls['expirydate'].setValue($event);
  }

  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPurchaseDetails();
  }
  onSubmit(data: PurchaseOrderDetails) {
    if (!this.validaCustomFormFields) {
      return;
    }
    if (this.dataSource?.detailid > 0) {
      data['detailid'] = this.dataSource?.detailid;
    }
    let confirmationMessageText = '';
    if (data?.gstPercent === 0 && data?.gstValue === 0) {
      confirmationMessageText = `CGST & SGST value is set to 0%.Do you still want to continue with 0%`;
    }
    if (data?.gstPercent > 0 && data?.gstValue === 0) {
      confirmationMessageText = `CGST value is ${data?.gstPercent} ,SGST value is 0%.Do you still want to continue with 0% for SGST`;
    }
    if (data?.gstPercent === 0 && data?.gstValue > 0) {
      confirmationMessageText = `SGST value is ${data?.gstPercent} ,CGST value is 0%.Do you still want to continue with 0% for CGST`;
    }
    data.poid = this.dataSource?.poid;
    if (!confirmationMessageText) {
      this.savePoDetails(data).subscribe(poDetail => this.closeEdit.emit({ closeOnEdit: true, purchaseOrderDetails: poDetail }));
      return;
    }
    this.confirmDialogService
      .confirmDialog('', confirmationMessageText)
      .pipe(
        filter(value => value),
        concatMap(() => this.savePoDetails(data))
      )
      .subscribe(poDetail => this.closeEdit.emit({ closeOnEdit: true, purchaseOrderDetails: poDetail }));
  }
  onIsTaxIncludedChange($event: any) {
    this.isTaxIncludedInTotalBillAmount = $event?.target?.checked;
  }
  calculateTaxFromTotalAmount(data: PurchaseOrderDetails) {
    if (!data) {
      return;
    }
    const quantity = this.formGroup.controls?.quantity?.value || 0;
    const taxValue = data?.unitprice * quantity;
    let cgstPercentageValue = data?.gstPercent / 100;
    let sgstPercentageValue = data?.gstValue / 100;
    if (cgstPercentageValue === 0 && sgstPercentageValue === 0) {
      return 0;
    }
    return taxValue - cgstPercentageValue - sgstPercentageValue;
  }
  private savePoDetails(data: PurchaseOrderDetails) {
    return this.purchaseOrderService.saveDetail(data);
  }
  private loadDefaults() {
    if (!this.isEdit) {
      this.formGroup.controls.discountpercent.setValue(this.discountPercentage);
    }
    forkJoin([this.drugDosageService.getAll(), this.medicineMasterService.getAll('all')]).subscribe(datas => {
      this.allDosages = Extension.isValidObject(datas[0]) ? datas[0] : undefined;
      this.allMedicines = Extension.isValidObject(datas[1]) ? datas[1] : undefined;
    });
    if (this.isEdit) {
      this.setEditItem();
    }
  }
  private setEditItem() {
    this.setDefaultSelectedItemsOnEdit(this.dataSource);
    this.formGroup.controls.drugid.setValue(this.dataSource.drugid);
    this.formGroup.controls.drugname.setValue(this.dataSource?.drugname);
    this.formGroup.controls.batchno.setValue(this.dataSource?.batchno);
    this.formGroup.controls.orderdate.setValue(this.dateFieldHelperService.formatDateValue(this.dataSource?.orderdate));
    this.formGroup.controls.manufacturedate.setValue(this.dateFieldHelperService.formatDateValue(this.dataSource?.manufacturedate));
    this.formGroup.controls.expirydate.setValue(this.dateFieldHelperService.formatDateValue(this.dataSource?.expirydate));
    this.formGroup.controls.quantity.setValue(this.dataSource?.quantity);
    this.formGroup.controls.unitprice.setValue(this.dataSource?.unitprice);
    this.formGroup.controls.conversionfactor.setValue(this.dataSource?.conversionfactor);
    this.formGroup.controls.breakupprice.setValue(this.dataSource?.breakupprice);
    this.formGroup.controls.mrp.setValue(this.dataSource?.mrp);
    this.formGroup.controls.rackNumber.setValue(this.dataSource?.rackNumber);
    this.formGroup.controls.hsn.setValue(this.dataSource?.hsn);
    this.formGroup.controls.dosagepower.setValue(this.dataSource?.dosagepower);
    this.formGroup.controls.freecount.setValue(this.dataSource?.freecount);
    this.formGroup.controls.discountpercent.setValue(this.dataSource?.discountpercent);
    this.formGroup.controls.discountvalue.setValue(this.dataSource?.discountvalue);
    //CGST
    this.formGroup.controls.gstPercent.setValue(this.dataSource?.gstPercent);
    //SGST
    this.formGroup.controls.gstValue.setValue(this.dataSource?.gstValue);
    this.formGroup.controls.amount.setValue(this.dataSource?.amount);
    this.calculateRowDataValues();
    //this.updateFormProps(this.purchaseOrderDetailList);
  }
  private updateGstAndTotal() {
    const totalPrice = this.formGroup.controls?.totalPrice?.value;
    //CGST
    const cGstPercent = this.formGroup.controls?.gstPercent?.value;
    //SGST
    const sGstPercent = this.formGroup.controls?.gstValue?.value;
    if (!totalPrice || totalPrice <= 0) {
      return;
    }
    let cgstValue, sgstValue;

    if (!this.isTaxIncludedInTotalBillAmount && (cGstPercent > 0 || sGstPercent > 0)) {
      let cgstPercentageValue = cGstPercent / 100;
      let sgstPercentageValue = sGstPercent / 100;
      cgstValue = totalPrice * cgstPercentageValue;
      sgstValue = totalPrice * sgstPercentageValue;
      const amount = totalPrice + cgstValue + sgstValue;
      this.formGroup.controls.amount.setValue(parseFloat(amount?.toFixed(2)));
    } else {
      this.formGroup.controls.amount.setValue(parseFloat(totalPrice?.toFixed(2)));
    }
  }
  private setTotalAndDiscountPrice() {
    const unitPrice = this.formGroup.controls?.unitprice?.value;
    const quantity = this.formGroup.controls?.quantity?.value;
    if (!unitPrice || !quantity || unitPrice <= 0 || quantity <= 0) {
      return;
    }
    let totalPrice = unitPrice * quantity;
    const discountpercent = this.formGroup.controls?.discountpercent?.value;
    if (discountpercent > 0) {
      const percentageValue = discountpercent / 100;
      const discountvalue = totalPrice * percentageValue;
      totalPrice = totalPrice - discountvalue;
      this.formGroup.controls.discountvalue.setValue(parseFloat(discountvalue?.toFixed(2)));
    }
    const totalPriceNumber = parseFloat(totalPrice?.toFixed(2));
    this.formGroup?.controls?.totalPrice.setValue(totalPriceNumber);
  }
  private setDefaultSelectedItemsOnEdit(data: PurchaseOrderDetails) {
    this.selectedRowItem = {
      medicineId: data?.drugid,
      drugDosage: data?.dosagepower,
      expiryDate: this.dateFieldHelperService.formatDateValue(data?.expirydate),
      manufactringDate: this.dateFieldHelperService.formatDateValue(data?.manufacturedate)
    };
  }

  private get validaCustomFormFields(): boolean {
    if (!this.formGroup.controls['drugid']?.value || this.formGroup.controls['drugid'].value === '-1') {
      this.formGroup.controls['drugid'].setErrors({ incorrect: true });
      this.snackBarService.infoNotification('', 'Please choose item');
      return false;
    }
    if (!this.formGroup.controls['expirydate']?.value) {
      this.formGroup.controls['expirydate'].setErrors({ incorrect: true });
      this.snackBarService.infoNotification('', 'Please enter expiry date');
      return false;
    }

    return true;
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
