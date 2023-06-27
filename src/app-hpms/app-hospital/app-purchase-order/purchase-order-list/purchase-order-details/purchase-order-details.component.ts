import { Component, forwardRef, Input, OnInit, OnDestroy } from '@angular/core';
import { UntypedFormArray, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { DrugDosage } from 'app-hpms/app-admin/prescription-management/model/drug-dosage.model';
import { DrugDosageService } from 'app-hpms/app-admin/prescription-management/services/drug-dosage.service';
import { forkJoin, Subscription } from 'rxjs';
import { MedicineMaster } from '../../medicine-list/model/medicine-master.model';
import { MedicineMasterService } from '../../medicine-list/services/medicine-master.service';
import { PurchaseOrderMasterConstant } from '../constants/purchase-order-master.constant';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { SelectedPurchaseOrderDetail } from '../model/selected-purchase-order-detail.model';
import { PurchaseOrderService } from '../services/purchase-order.service';

@Component({
  selector: 'hpms-purchase-order-details',
  templateUrl: './purchase-order-details.component.html',
  styleUrls: ['./purchase-order-details.component.scss'],
  providers: [
    MedicineMasterService,
    DrugDosageService,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PurchaseOrderDetailsComponent),
      multi: true
    }
  ]
})
export class PurchaseOrderDetailsComponent implements OnInit, OnDestroy {
  @Input() set formGroup(value: UntypedFormGroup) {
    this._loadDetails = false;
    this._formGroup = value;
  }
  @Input() purchaseOrderDetailList: PurchaseOrderDetails[];
  @Input() set isEdit(value: boolean) {
    this._isEdit = value;
    if (!value) {
      this.addPoDetailsDefaultRows();
    }
  }
  allMedicines: MedicineMaster[];
  selectedRowItems: SelectedPurchaseOrderDetail[] = [];
  allDosages: DrugDosage[] = [];
  private _formGroup: UntypedFormGroup;
  private _loadDetails = false;
  private subscription: Subscription;
  private _isEdit: boolean;
  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private medicineMasterService: MedicineMasterService,
    private drugDosageService: DrugDosageService,
    private fieldHelperService: FieldHelperService,
    private snackBarService: SnackBarService
  ) {}

  ngOnInit(): void {
    this.loadDefaults();
  }
  addRow() {
    this.purchaseOrderService.addPoDetailsRow(this.purchaseOrderDetailFormArray);
  }
  getSelectedItem(key: string, rowIndex: number) {
    return this.selectedRowItems.length > 0 && rowIndex < this.selectedRowItems.length ? this.selectedRowItems[rowIndex][key] : null;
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

  removeRow(rowIndex) {
    this.purchaseOrderDetailFormArray.removeAt(rowIndex);
    this.calculatePoTotals();
  }
  get loadDetails(): boolean {
    return this._loadDetails;
  }
  get formGroup(): UntypedFormGroup {
    return this._formGroup;
  }
  get purchaseOrderDetailFormArray(): UntypedFormArray {
    return this.formGroup.get('purchaseOrderDetails') as UntypedFormArray;
  }
  get isEdit(): boolean {
    return this._isEdit;
  }
  OnSelectedMedicineChange($event: MedicineMaster, rowIndex: number) {
    const hasValidMedicine = this.hasValidMedicine($event?.mid, rowIndex);
    if (hasValidMedicine) {
      this.purchaseOrderDetailFormArray.controls[rowIndex]['controls'].drugid.setValue($event?.mid);
      this.purchaseOrderDetailFormArray.controls[rowIndex]['controls'].drugname.setValue($event?.medicinename);
    }
  }
  manufactureDateChange(rowIndex, $event) {
    this.purchaseOrderDetailFormArray.controls[rowIndex]['controls']['manufacturedate'].setValue($event);
  }
  expiryDateChange(rowIndex, $event) {
    this.purchaseOrderDetailFormArray.controls[rowIndex]['controls']['expirydate'].setValue($event);
  }
  getManufacturingDate(index: number) {
    const manufactureDate =
      index < this.purchaseOrderDetailList?.length
        ? this.fieldHelperService.formatDateValue(this.purchaseOrderDetailList[index]?.manufacturedate)
        : '';
    return manufactureDate;
  }
  getExpiryDate(index: number) {
    const expirydate =
      index < this.purchaseOrderDetailList?.length
        ? this.fieldHelperService.formatDateValue(this.purchaseOrderDetailList[index]?.expirydate)
        : '';
    return expirydate;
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
  private hasValidMedicine(newDrugId, rowIndex) {
    for (let index = 0; index < this.purchaseOrderDetailFormArray.controls.length; index++) {
      const control = this.purchaseOrderDetailFormArray.controls[index]['controls'].drugid;
      if (newDrugId === control?.value) {
        this.snackBarService.infoNotification('Purchase Order', PurchaseOrderMasterConstant.message.error.alreadyAdded);
        // setTimeout(() => {
        //   this.removeRow(rowIndex);
        // }, 300);
        return false;
      }
    }
    return true;
  }
  private setEditItem() {
    for (let index = 0; index <= this.purchaseOrderDetailList.length - 1; index++) {
      this.addRow();
      this.setDefaultSelectedItemsOnEdit(this.purchaseOrderDetailList[index]);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].drugid.setValue(this.purchaseOrderDetailList[index].drugid);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].drugname.setValue(this.purchaseOrderDetailList[index]?.drugname);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].batchno.setValue(this.purchaseOrderDetailList[index]?.batchno);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].orderdate.setValue(
        this.fieldHelperService.formatDateValue(this.purchaseOrderDetailList[index]?.orderdate)
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].manufacturedate.setValue(
        this.fieldHelperService.formatDateValue(this.purchaseOrderDetailList[index]?.manufacturedate)
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].expirydate.setValue(
        this.fieldHelperService.formatDateValue(this.purchaseOrderDetailList[index]?.expirydate)
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].quantity.setValue(this.purchaseOrderDetailList[index]?.quantity);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].unitprice.setValue(this.purchaseOrderDetailList[index]?.unitprice);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].conversionfactor.setValue(
        this.purchaseOrderDetailList[index]?.conversionfactor
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].breakupprice.setValue(
        this.purchaseOrderDetailList[index]?.breakupprice
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].mrp.setValue(this.purchaseOrderDetailList[index]?.mrp);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].rackNumber.setValue(this.purchaseOrderDetailList[index]?.rackNumber);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].strength.setValue(this.purchaseOrderDetailList[index]?.strength);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].dosagepower.setValue(this.purchaseOrderDetailList[index]?.dosagepower);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].freecount.setValue(this.purchaseOrderDetailList[index]?.freecount);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].discountpercent.setValue(
        this.purchaseOrderDetailList[index]?.discountpercent
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].discountvalue.setValue(
        this.purchaseOrderDetailList[index]?.discountvalue
      );
      this.purchaseOrderDetailFormArray.controls[index]['controls'].gstPercent.setValue(this.purchaseOrderDetailList[index]?.gstPercent);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].gstValue.setValue(this.purchaseOrderDetailList[index]?.gstValue);
      this.purchaseOrderDetailFormArray.controls[index]['controls'].amount.setValue(this.purchaseOrderDetailList[index]?.amount);
      this.calculateRowDataValues(this.purchaseOrderDetailFormArray.controls[index]);
    }
    this.updateFormProps(this.purchaseOrderDetailList);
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
  private addPoDetailsDefaultRows() {
    for (let index = 0; index < 2; index++) {
      this.purchaseOrderService.addPoDetailsRow(this.purchaseOrderDetailFormArray);
    }
    this._loadDetails = true;
    this.calculatePoTotals();
  }
  private setDefaultSelectedItemsOnEdit(data: PurchaseOrderDetails) {
    this.selectedRowItems.push({
      medicineId: data?.drugid,
      drugDosage: data?.dosagepower,
      expiryDate: this.fieldHelperService.formatDateValue(data?.expirydate),
      manufactringDate: this.fieldHelperService.formatDateValue(data?.manufacturedate)
    });
  }
  private calculatePoTotals() {
    const quantity = this.purchaseOrderDetailFormArray?.length;
    if (!quantity || quantity === 0) {
      return;
    }
    this.subscription = this.purchaseOrderDetailFormArray.valueChanges.subscribe(data => {
      // if (calculateRowData) {
      //   data?.forEach(item => {
      //     this.calculateRowDataValues(item);
      //   });
      // }
      this.updateFormProps(data);
    });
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
