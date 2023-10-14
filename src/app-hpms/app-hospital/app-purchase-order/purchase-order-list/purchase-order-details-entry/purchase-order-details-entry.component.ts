import { Component, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { DrugDosage } from 'app-hpms/app-admin/prescription-management/model/drug-dosage.model';
import { DrugDosageService } from 'app-hpms/app-admin/prescription-management/services/drug-dosage.service';
import { forkJoin, Subscription } from 'rxjs';
import { MedicineMaster } from '../../medicine-list/model/medicine-master.model';
import { MedicineMasterService } from '../../medicine-list/services/medicine-master.service';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { SelectedPurchaseOrderDetail } from '../model/selected-purchase-order-detail.model';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { PurchaseOrderService } from '../services/purchase-order.service';
@Component({
  selector: 'hpms-purchase-order-details-entry',
  templateUrl: './purchase-order-details-entry.component.html',
  styleUrls: ['./purchase-order-details-entry.component.scss'],
  providers: [MedicineMasterService, DrugDosageService]
})
export class PurchaseOrderDetailsEntryComponent implements OnInit, OnDestroy {
  @Input() dataSource: PurchaseOrderDetails = <PurchaseOrderDetails>{};
  @Output() closeEdit = new EventEmitter<boolean>();
  formGroup: UntypedFormGroup;
  allMedicines: MedicineMaster[];
  selectedRowItem: SelectedPurchaseOrderDetail = <SelectedPurchaseOrderDetail>{};
  allDosages: DrugDosage[] = [];
  private _loadDetails = false;
  private subscription: Subscription;
  constructor(
    private medicineMasterService: MedicineMasterService,
    private drugDosageService: DrugDosageService,
    private fieldHelperService: FieldHelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private purchaseOrderService: PurchaseOrderService
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.loadDefaults();
  }
  calculateRowDataValues(rowControl) {
    this.setTotalAndDiscountPrice(rowControl);
    this.updateBreakUpPrice(rowControl);
    this.updateGstAndTotal(rowControl);
  }

  updateBreakUpPrice(rowControl) {
    const unitPrice = rowControl?.controls?.unitprice?.value;
    const conversionFactor = rowControl?.controls?.conversionfactor?.value;
    if (!unitPrice || !conversionFactor || unitPrice <= 0 || conversionFactor <= 0) {
      return;
    }
    let breakupprice = unitPrice / conversionFactor;
    breakupprice = parseFloat(breakupprice.toFixed(2));
    rowControl.controls.breakupprice.setValue(breakupprice);
  }
  get loadDetails(): boolean {
    return this._loadDetails;
  }
  get isEdit(): boolean {
    return this?.dataSource?.detailid > 0;
  }
  OnSelectedMedicineChange($event: MedicineMaster) {
    if ($event) {
      this.formGroup.controls.drugid.setValue($event?.mid);
      this.formGroup.controls.drugname.setValue($event?.medicinename);
    }
  }
  manufactureDateChange($event) {
    this.formGroup.controls['manufacturedate'].setValue($event);
  }
  expiryDateChange($event) {
    this.formGroup.controls['expirydate'].setValue($event);
  }

  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPurchaseOrderDetails();
  }
  onSubmit(data: PurchaseOrderDetails) {
    if (this.dataSource?.detailid > 0) {
      data['detailid'] = this.dataSource?.detailid;
    }
    data.poid = this.dataSource?.poid;
    this.purchaseOrderService.saveDetail(data).subscribe(data => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    forkJoin([this.drugDosageService.getAll(), this.medicineMasterService.getAll()]).subscribe(datas => {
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
    this.formGroup.controls.orderdate.setValue(this.fieldHelperService.formatDateValue(this.dataSource?.orderdate));
    this.formGroup.controls.manufacturedate.setValue(this.fieldHelperService.formatDateValue(this.dataSource?.manufacturedate));
    this.formGroup.controls.expirydate.setValue(this.fieldHelperService.formatDateValue(this.dataSource?.expirydate));
    this.formGroup.controls.quantity.setValue(this.dataSource?.quantity);
    this.formGroup.controls.unitprice.setValue(this.dataSource?.unitprice);
    this.formGroup.controls.conversionfactor.setValue(this.dataSource?.conversionfactor);
    this.formGroup.controls.breakupprice.setValue(this.dataSource?.breakupprice);
    this.formGroup.controls.mrp.setValue(this.dataSource?.mrp);
    this.formGroup.controls.rackNumber.setValue(this.dataSource?.rackNumber);
    this.formGroup.controls.strength.setValue(this.dataSource?.strength);
    this.formGroup.controls.dosagepower.setValue(this.dataSource?.dosagepower);
    this.formGroup.controls.freecount.setValue(this.dataSource?.freecount);
    this.formGroup.controls.discountpercent.setValue(this.dataSource?.discountpercent);
    this.formGroup.controls.discountvalue.setValue(this.dataSource?.discountvalue);
    this.formGroup.controls.gstPercent.setValue(this.dataSource?.gstPercent);
    this.formGroup.controls.gstValue.setValue(this.dataSource?.gstValue);
    this.formGroup.controls.amount.setValue(this.dataSource?.amount);
    this.calculateRowDataValues(this.formGroup.controls);
    //this.updateFormProps(this.purchaseOrderDetailList);
  }
  private updateGstAndTotal(rowControl) {
    const totalPrice = rowControl?.controls?.totalPrice?.value;
    const gstPercent = rowControl?.controls?.gstPercent?.value;
    if (!totalPrice || totalPrice <= 0) {
      return;
    }
    let gstValue;

    if (gstPercent > 0) {
      let percentageValue = gstPercent / 100;
      gstValue = totalPrice * percentageValue;
      const amount = totalPrice + gstValue;
      rowControl.controls.amount.setValue(parseFloat(amount?.toFixed(2)));
      rowControl.controls.gstValue.setValue(parseFloat(gstValue?.toFixed(2)));
    }
  }
  private setTotalAndDiscountPrice(rowControl) {
    const unitPrice = rowControl?.controls?.unitprice?.value;
    const quantity = rowControl?.controls?.quantity?.value;
    if (!unitPrice || !quantity || unitPrice <= 0 || quantity <= 0) {
      return;
    }
    let totalPrice = unitPrice * quantity;
    const discountpercent = rowControl?.controls?.discountpercent?.value;
    if (discountpercent > 0) {
      const percentageValue = discountpercent / 100;
      const discountvalue = totalPrice * percentageValue;
      totalPrice = totalPrice - discountvalue;
      rowControl.controls.discountvalue.setValue(parseFloat(discountvalue?.toFixed(2)));
    }
    const totalPriceNumber = parseFloat(totalPrice?.toFixed(2));
    rowControl.controls.totalPrice.setValue(totalPriceNumber);
  }
  private setDefaultSelectedItemsOnEdit(data: PurchaseOrderDetails) {
    this.selectedRowItem = {
      medicineId: data?.drugid,
      drugDosage: data?.dosagepower,
      expiryDate: this.fieldHelperService.formatDateValue(data?.expirydate),
      manufactringDate: this.fieldHelperService.formatDateValue(data?.manufacturedate)
    };
  }
  private updateFormProps(data: any[]) {
    const dataItems = data?.filter(x => x?.amount > 0);
    const dataQuantity = dataItems?.length || 0;
    this.setParentFormValues('totalquantity', dataQuantity);
    const totalPrice = data.reduce((a, b) => a + +b?.totalPrice, 0);
    this.setParentFormValues('subtotal', totalPrice);
    const freecount = data.reduce((a, b) => a + +b?.freecount, 0);
    this.setParentFormValues('freecount', freecount);
    const discountpercent = data.reduce((a, b) => a + +b?.discountpercent, 0);
    this.setParentFormValues('discountpercent', discountpercent);
    const discountvalue = data.reduce((a, b) => a + +b?.discountvalue, 0);
    this.setParentFormValues('discountvalue', discountvalue);
    const gstValue = data.reduce((a, b) => a + +b?.gstValue, 0);
    this.setParentFormValues('tax', gstValue);
    let gstPercent = data.reduce((a, b) => a + +b?.gstPercent, 0);
    gstPercent = gstPercent / dataQuantity;
    this.setParentFormValues('taxPercent', gstPercent);
    const grandTotal = data.reduce((a, b) => a + +b?.amount, 0);
    this.setParentFormValues('grandTotal', grandTotal);
  }
  private setParentFormValues(key: string, value: any) {
    if (key && value) {
      this.formGroup.controls[key].setValue(value);
    }
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
