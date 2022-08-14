import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { MedicalBillTemplateService } from '../services/medical-bill-template.service';
import { MedicalBillTemplate } from './model/medical-bill-template';
import { Observable, of } from 'rxjs';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { MedicalBillTemplateDetail } from './model/medical-bill-template-detail';
import { MedicalBillTemplateConstants } from '../constants/medical-bill-template-constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';

@Component({
  selector: 'hpms-medical-bill-template',
  templateUrl: './medical-bill-template.component.html',
  styleUrls: ['./medical-bill-template.component.scss'],
  providers: [MedicalBillTemplateService]
})
export class MedicalBillTemplateComponent implements OnInit {
  editItem: MedicalBillTemplate = <MedicalBillTemplate>{};
  allDrugs: InvoiceDropDown[] = [];
  formGroup: UntypedFormGroup;
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  isDetailsLoaded = false;
  quantity: number = 0;
  itemCost: number = 0;
  private selectedDrug: InvoiceDropDown;
  @Input() set dataSource(value: MedicalBillTemplate) {
    this.editItem = value;
    this.allDrugs = value?.allDrugs;
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: UntypedFormBuilder,
    private formBuilderService: HpmsFormBuilderService,
    private medicalBillTemplateService: MedicalBillTemplateService,
    private snackBarService: SnackBarService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.mBillTemplate);
  }

  ngOnInit(): void {
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    this.isDetailsLoaded = false;
    this.loadMedicalBillById().subscribe(responses => {
      const isEdit = this.editItem && this.editItem.hasOwnProperty('templateId') && this.editItem.templateId > 0;
      this.isDetailsLoaded = !isEdit;
      if (isEdit) {
        this.editItem.medicallBillDetailTemplates = responses ? responses : [];
        this.editItemForm();
        this.isDetailsLoaded = true;
      }
    });
  }
  editItemForm() {
    this.formGroup.controls['templateName'].setValue(this.editItem.templateName ? this.editItem.templateName.toString() : '');
    const medicalBillDetails = this.editItem.medicallBillDetailTemplates;
    if (medicalBillDetails && medicalBillDetails.length === 0) {
      return;
    }
    for (let index = 0; index < medicalBillDetails.length; index++) {
      this.addNewRow();
      if (this.medicallBillDetailTemplates.controls[index]['controls'].drugId) {
        this.medicallBillDetailTemplates.controls[index]['controls'].drugId.setValue(medicalBillDetails[index].drugId.toString());
      }
      if (this.medicallBillDetailTemplates.controls[index]['controls'].quantity) {
        this.medicallBillDetailTemplates.controls[index]['controls'].quantity.setValue(medicalBillDetails[index].quantity);
      }
      if (this.medicallBillDetailTemplates.controls[index]['controls'].itemCost) {
        this.medicallBillDetailTemplates.controls[index]['controls'].itemCost.setValue(medicalBillDetails[index].itemCost);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getMedicalBillTemplateForm();
  }
  OnSelectedItemMedicineChange($event) {
    this.selectedDrug = $event;
    this.calculateMedicinePrice();
  }
  getMedicineNameById(control: AbstractControl) {
    if (this.allDrugs && this.allDrugs.length > 0) {
      const id = control?.value['drugId'] ? parseInt(control?.value['drugId']) : 0;
      const medicine = this.allDrugs.find(x => x.id === id);
      return medicine ? medicine.displayName : '';
    }
    return '';
  }
  addRowItem() {
    if (!this.allowNewDrug) {
      return;
    }
    if (!this.selectedDrug || this.selectedDrug?.id <= 0) {
      return;
    }
    if (this.quantity <= 0) {
      this.snackBarService.infoNotification('Medicine', MedicalBillTemplateConstants.message.error.inValidQuantity);
      return;
    }
    this.addNewRow();
    this.quantity = 0;
  }
  calculateMedicinePrice() {
    if (this.selectedDrug?.sellingPrice && this.quantity > 0) {
      this.itemCost = this.selectedDrug?.sellingPrice * this.quantity;
    }
  }
  calculatePrice(pointIndex) {
    const quantityInvalid =
      !this.medicallBillDetailTemplates.controls[pointIndex].value.quantity ||
      isNaN(this.medicallBillDetailTemplates.controls[pointIndex].value.quantity);

    if (quantityInvalid) {
      return;
    }
    const quantityValue = parseFloat(this.medicallBillDetailTemplates.controls[pointIndex].value.quantity);
    if (quantityValue <= 0) {
      //  this.snackBarService.infoNotification('Medicine', MedicalBillTemplateConstants.message.error.inValidQuantity);
      return;
    }
    const selectedDrug = this.medicallBillDetailTemplates.controls[pointIndex].value.drugId;
    const drugDetail = this.allDrugs.filter(dd => dd.id === parseInt(selectedDrug, 10));
    if (!drugDetail || drugDetail.length <= 0) {
      return;
    }

    const price = drugDetail[0].sellingPrice * quantityValue;
    this.medicallBillDetailTemplates.controls[pointIndex]['controls'].itemCost.setValue(price);
  }
  deleteRowItem(index) {
    this.medicallBillDetailTemplates.removeAt(index);
  }
  get medicallBillDetailTemplates() {
    return this.formGroup.get('medicallBillDetailTemplates') as UntypedFormArray;
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: MedicalBillTemplate) {
    if (this.editItem !== undefined && this.editItem.templateId > 0) {
      data.templateId = this.editItem.templateId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.setTotalPrice(data);
    this.medicalBillTemplateService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  get hasData() {
    return this.allDrugs && this.allDrugs.length > 0;
  }
  get displayRowList(): boolean {
    return (
      this.medicallBillDetailTemplates && this.medicallBillDetailTemplates.controls && this.medicallBillDetailTemplates.controls.length > 0
    );
  }
  get allowSave() {
    let isValidItem = true;
    if (this.displayRowList) {
      for (let index = 0; index < this.medicallBillDetailTemplates.controls.length; index++) {
        if (!this.medicallBillDetailTemplates.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && this.displayRowList && isValidItem ? undefined : 'disabled';
  }
  private setTotalPrice(medicalBill: MedicalBillTemplate) {
    let totlaPrice = 0.0;
    for (let index = 0; index < medicalBill.medicallBillDetailTemplates.length; index++) {
      totlaPrice = totlaPrice + medicalBill.medicallBillDetailTemplates[index].itemCost;
    }
  }
  private loadMedicalBillById(): Observable<MedicalBillTemplateDetail[]> {
    if (!this.editItem.hasOwnProperty('templateId') || this.editItem.templateId === 0) {
      return of(undefined);
    }
    return this.medicalBillTemplateService.loadDetailedItem(this.editItem.templateId);
  }
  private get allowNewDrug(): boolean {
    const newDrugId = this.selectedDrug.id || 0;
    for (let index = 0; index < this.medicallBillDetailTemplates.controls.length; index++) {
      const control = this.medicallBillDetailTemplates.controls[index]['controls'].drugId;
      if (newDrugId === control?.value) {
        this.snackBarService.infoNotification('Medicine', MedicalBillTemplateConstants.message.error.alreadyAdded);
        return false;
      }
    }
    return true;
  }
  private addNewRow() {
    this.medicallBillDetailTemplates.push(
      this.formBuilder.group({
        drugId: [this.selectedDrug?.id, [Validators.required]],
        quantity: [this.quantity, [Validators.required, Validators.min(1)]],
        itemCost: [this.itemCost, [Validators.required]]
      })
    );
  }
}
