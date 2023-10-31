import { Component, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Extension } from '@shared/extensions/extension';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { DrugDosage } from 'app-hpms/app-admin/prescription-management/model/drug-dosage.model';
import { DrugDosageService } from 'app-hpms/app-admin/prescription-management/services/drug-dosage.service';
import { forkJoin, Subscription } from 'rxjs';
import { MedicineMaster } from '../../medicine-list/model/medicine-master.model';
import { MedicineMasterService } from '../../medicine-list/services/medicine-master.service';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { SelectedPurchaseReceiptDetail } from '../model/selected-purchase-receipt-detail.model';
import { PurchaseOrderDetails } from 'app-hpms/app-purchase-order/purchase-order-list/model/purchase-order-details.model';
import { PurchaseReceiptDetailsModalResponse } from '../model/purchase-receipt-details-modal-response';
import { PurchaseReceiptDetails } from '../model/purchase-receipt-details.model';
import { PurchaseReceiptService } from '../services/purchase-receipt.service';
@Component({
  selector: 'hpms-purchase-receipt-details-entry',
  templateUrl: './purchase-receipt-details-entry.component.html',
  styleUrls: ['./purchase-receipt-details-entry.component.scss'],
  providers: [MedicineMasterService, DrugDosageService]
})
export class PurchaseReceiptDetailsEntryComponent implements OnInit, OnDestroy {
  @Input() set dataSource(value: PurchaseReceiptDetails) {
    this._dataSource = value;
  }
  @Output() closeEdit = new EventEmitter<PurchaseReceiptDetailsModalResponse>();
  formGroup: UntypedFormGroup;
  allMedicines: MedicineMaster[];
  selectedRowItem: SelectedPurchaseReceiptDetail = <SelectedPurchaseReceiptDetail>{};
  allDosages: DrugDosage[] = [];
  private _loadDetails = false;
  private subscription: Subscription;
  private _dataSource: PurchaseReceiptDetails = <PurchaseReceiptDetails>{};
  constructor(
    private medicineMasterService: MedicineMasterService,
    private drugDosageService: DrugDosageService,
    private fieldHelperService: FieldHelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private purchaseReceiptService: PurchaseReceiptService,
    private snackBarService: SnackBarService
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
    const unitPrice = this.formGroup?.controls?.unitprice?.value;
    const conversionFactor = this.formGroup?.controls?.conversionfactor?.value;
    if (!unitPrice || !conversionFactor || unitPrice <= 0 || conversionFactor <= 0) {
      return;
    }
    let breakupprice = unitPrice / conversionFactor;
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
    this.formGroup = this.hpmsFormBuilderService.getPurchaseDetails();
  }
  onSubmit(data: PurchaseReceiptDetails) {
    if (!this.validaCustomFormFields) {
      return;
    }
    if (data?.purchaseOrderRefId === 0) {
      data['purchaseOrderRefId'] = data?.detailid;
      data['detailid'] = 0;
    }

    this.purchaseReceiptService
      .saveDetail(data)
      .subscribe(data => this.closeEdit.emit({ closeOnEdit: true, purchaseReceiptDetails: data }));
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
    this.calculateRowDataValues();
    //this.updateFormProps(this.purchaseOrderDetailList);
  }
  private updateGstAndTotal() {
    const totalPrice = this.formGroup.controls?.totalPrice?.value;
    const gstPercent = this.formGroup.controls?.gstPercent?.value;
    if (!totalPrice || totalPrice <= 0) {
      return;
    }
    let gstValue = 0;

    if (gstPercent > 0) {
      let percentageValue = gstPercent / 100;
      gstValue = totalPrice * percentageValue;
      const amount = totalPrice + gstValue;
      this.formGroup.controls.amount.setValue(parseFloat(amount?.toFixed(2)));
      this.formGroup.controls.gstValue.setValue(parseFloat(gstValue?.toFixed(2)));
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
      expiryDate: this.fieldHelperService.formatDateValue(data?.expirydate),
      manufactringDate: this.fieldHelperService.formatDateValue(data?.manufacturedate)
    };
  }

  private get validaCustomFormFields(): boolean {
    if (!this.formGroup.controls['drugid']?.value || this.formGroup.controls['drugid'].value === '-1') {
      this.formGroup.controls['drugid'].setErrors({ incorrect: true });
      this.snackBarService.infoNotification('', 'Please choose item');
      return false;
    }
    if (!this.formGroup.controls['manufacturedate']?.value) {
      this.formGroup.controls['manufacturedate'].setErrors({ incorrect: true });
      this.snackBarService.infoNotification('', 'Please enter manufacturing date');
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
