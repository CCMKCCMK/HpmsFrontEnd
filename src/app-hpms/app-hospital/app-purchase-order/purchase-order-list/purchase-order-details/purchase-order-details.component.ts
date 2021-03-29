import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { FormArray, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { Extension } from '@shared/extensions/extension';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { DrugDosage } from 'app-hpms/app-admin/prescription-management/model/drug-dosage.model';
import { DrugDosageService } from 'app-hpms/app-admin/prescription-management/services/drug-dosage.service';
import { forkJoin } from 'rxjs';
import { MedicineMaster } from '../../medicine-list/model/medicine-master.model';
import { MedicineMasterService } from '../../medicine-list/services/medicine-master.service';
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
export class PurchaseOrderDetailsComponent implements OnInit {
  @Input() set formGroup(value: FormGroup) {
    this._loadDetails = false;
    this._formGroup = value;
    this.addPoDetailsDefaultRows();
  }
  @Input() purchaseOrderDetailList: PurchaseOrderDetails[];
  @Input() isEdit: boolean;
  allMedicines: MedicineMaster[];
  selectedRowItems: SelectedPurchaseOrderDetail[] = [];
  allDosages: DrugDosage[] = [];
  private _formGroup: FormGroup;
  private _loadDetails = false;
  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private medicineMasterService: MedicineMasterService,
    private drugDosageService: DrugDosageService,
    private fieldHelperService: FieldHelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService
  ) {}

  ngOnInit(): void {
    this.loadDefaults();
  }
  addRow() {
    this.purchaseOrderService.addPoDetailsRow(this.purchaseOrderDetailFormArray);
  }
  getSelectedItem(key: string, rowIndex: number) {
    return this.selectedRowItems.length > 0 && this.selectedRowItems.length < rowIndex ? this.selectedRowItems[rowIndex][key] : null;
  }
  get loadDetails(): boolean {
    return this._loadDetails;
  }
  get formGroup(): FormGroup {
    return this._formGroup;
  }
  get purchaseOrderDetailFormArray(): FormArray {
    return this.formGroup.get('purchaseOrderDetails') as FormArray;
  }
  OnSelectedMedicineChange($event, pointIndex) {}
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
    if (this.isEdit) {
      for (let index = 0; index < this.purchaseOrderDetailList.length; index++) {
        this.setDefaultSelectedItemsOnEdit(this.purchaseOrderDetailList[index]);
        this.purchaseOrderDetailFormArray.controls[index]['controls'].drugid.setValue(this.purchaseOrderDetailList[index].drugid);
        this.purchaseOrderDetailFormArray.controls[index]['controls'].batchno.setValue(this.purchaseOrderDetailList[index]?.batchno);
        this.purchaseOrderDetailFormArray.controls[index]['controls'].drugname.setValue(this.purchaseOrderDetailList[index]?.drugname);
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
        this.purchaseOrderDetailFormArray.controls[index]['controls'].dosagepower.setValue(
          this.purchaseOrderDetailList[index]?.dosagepower
        );
        this.purchaseOrderDetailFormArray.controls[index]['controls'].freecount.setValue(this.purchaseOrderDetailList[index]?.freecount);
        this.purchaseOrderDetailFormArray.controls[index]['controls'].discountpercent.setValue(
          this.purchaseOrderDetailList[index]?.discountpercent
        );
        this.purchaseOrderDetailFormArray.controls[index]['controls'].discountvalue.setValue(
          this.purchaseOrderDetailList[index]?.discountvalue
        );
      }
    }
  }
  private addPoDetailsDefaultRows() {
    for (let index = 0; index < 5; index++) {
      this.purchaseOrderService.addPoDetailsRow(this.purchaseOrderDetailFormArray);
    }
    this._loadDetails = true;
  }
  private setDefaultSelectedItemsOnEdit(data: PurchaseOrderDetails) {
    this.selectedRowItems.push({
      medicineId: data?.drugid,
      drugDosage: data?.dosagepower,
      expiryDate: this.fieldHelperService.formatDateValue(data?.expirydate),
      manufactringDate: this.fieldHelperService.formatDateValue(data?.manufacturedate)
    });
  }
}
