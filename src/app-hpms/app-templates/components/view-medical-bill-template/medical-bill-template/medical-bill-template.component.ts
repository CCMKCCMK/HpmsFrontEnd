import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { Drugs } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs';
import { MedicalBillTemplateService } from '../services/medical-bill-template.service';
import { MedicalBillTemplate } from './model/medical-bill-template';
import { Observable, of } from 'rxjs';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { MedicalBillTemplateDetail } from './model/medical-bill-template-detail';
import { MedicalBillTemplateConstants } from '../constants/medical-bill-template-constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-medical-bill-template',
  templateUrl: './medical-bill-template.component.html',
  styleUrls: ['./medical-bill-template.component.scss'],
  providers: [MedicalBillTemplateService]
})
export class MedicalBillTemplateComponent implements OnInit {
  editItem: MedicalBillTemplate = <MedicalBillTemplate>{};
  allDrugs: any[] = [];
  drug: Drugs = <Drugs>{};
  formGroup: FormGroup;
  dt = new Date();
  drugsDefaultSelectedItems: number[] = [];
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  isDetailsLoaded = false;
  @Input() set dataSource(value: MedicalBillTemplate) {
    this.editItem = value;
    this.allDrugs = value?.allDrugs;
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: FormBuilder,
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
      if (index > 0) {
        this.addNewRow();
      }
      if (this.medicallBillDetailTemplates.controls[index]['controls'].drugId) {
        this.medicallBillDetailTemplates.controls[index]['controls'].drugId.setValue(medicalBillDetails[index].drugId.toString());
        this.drugsDefaultSelectedItems.push(medicalBillDetails[index].drugId);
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
  addRowItem() {
    this.addNewRow();
    this.drugsDefaultSelectedItems.push(0);
  }

  calculatePrice(pointIndex) {
    const quantityInvalid =
      !this.medicallBillDetailTemplates.controls[pointIndex].value.quantity ||
      isNaN(this.medicallBillDetailTemplates.controls[pointIndex].value.quantity);

    if (quantityInvalid) {
      return;
    }
    const selectedDrug = this.medicallBillDetailTemplates.controls[pointIndex].value.drugId;
    const drugDetail = this.allDrugs.filter(dd => dd.id === parseInt(selectedDrug, 10));
    if (!drugDetail || drugDetail.length <= 0) {
      return;
    }

    const price = drugDetail[0].sellingPrice * parseFloat(this.medicallBillDetailTemplates.controls[pointIndex].value.quantity);
    this.medicallBillDetailTemplates.controls[pointIndex]['controls'].itemCost.setValue(price);
  }
  deleteRowItem(index) {
    this.medicallBillDetailTemplates.removeAt(index);
    if (this.drugsDefaultSelectedItems && this.drugsDefaultSelectedItems.length > 0) {
      this.drugsDefaultSelectedItems.splice(index, 1);
    }
  }
  get medicallBillDetailTemplates() {
    return this.formGroup.get('medicallBillDetailTemplates') as FormArray;
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  OnSelectedItemChange(event: { id: number; text: string }, rowIndex: number) {
    const newDrugId = event.id || 0;
    if (this.medicallBillDetailTemplates.controls[rowIndex]['controls'].drugId) {
      const drugId = this.medicallBillDetailTemplates.controls[rowIndex]['controls'].drugId.value;
      if (newDrugId === drugId) {
        this.snackBarService.infoNotification('Medicine', MedicalBillTemplateConstants.message.error.alreadyAdded);
        return;
      }
    }
    this.medicallBillDetailTemplates.controls[rowIndex]['controls'].drugId.setValue(newDrugId);
    this.calculatePrice(rowIndex);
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
  get allowSave() {
    const allRows =
      this.medicallBillDetailTemplates && this.medicallBillDetailTemplates.controls && this.medicallBillDetailTemplates.length > 0;
    let isValidItem = true;
    if (allRows) {
      for (let index = 0; index < this.medicallBillDetailTemplates.controls.length; index++) {
        if (!this.medicallBillDetailTemplates.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && allRows && isValidItem ? undefined : 'disabled';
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
  private addNewRow() {
    this.medicallBillDetailTemplates.push(
      this.formBuilder.group({
        drugId: ['', [Validators.required]],
        quantity: ['', [Validators.required]],
        itemCost: ['', [Validators.required]]
      })
    );
  }
}
