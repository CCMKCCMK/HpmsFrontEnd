import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientBooking } from 'app-hpms/app-hospital/patient-management/view-bookings/online-booking/models/patient-booking';
import { LabMedicalTests } from 'app-hpms/app-hospital/view-medical-tests/model/lab-medical-tests';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { Observable, of } from 'rxjs';
import { LaboratoryBillTemplateConstants } from '../constants/laboratory-bill-template-constants';
import { LaboratoryTemplateBillsService } from '../services/laboratory-template-bills.service';
import { LaboratoryBillTemplate } from './model/laboratory-bill-template';
import { LaboratoryBillTemplateDetail } from './model/laboratory-bill-template-detail';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-laboratory-bill-template',
  templateUrl: './laboratory-bill-template.component.html',
  styleUrls: ['./laboratory-bill-template.component.scss'],
  providers: [LaboratoryTemplateBillsService]
})
export class LaboratoryBillTemplateComponent implements OnInit {
  test: LabMedicalTests = <LabMedicalTests>{};
  editItem: LaboratoryBillTemplate = <LaboratoryBillTemplate>{};
  allTests: any[] = [];
  formGroup: FormGroup;
  dt = new Date();
  selectedPatientValue: string;
  testDefaultSelectedItems: number[] = [];
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  allPatients: PatientBooking[] = [];
  billDetails: LaboratoryBillTemplateDetail[];
  isDetailsLoaded = false;
  @Input() set dataSource(value: LaboratoryBillTemplate) {
    this.editItem = value;
    this.allTests = value?.allTests;
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: FormBuilder,
    private laboratoryBillsService: LaboratoryTemplateBillsService,
    private formBuilderService: HpmsFormBuilderService,
    private snackBarService: SnackBarService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.lBillTemplate);
  }

  ngOnInit(): void {
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    this.isDetailsLoaded = false;
    this.loadLabBillById().subscribe(response => {
      const isEdit = this.editItem && this.editItem.hasOwnProperty('templateId') && this.editItem.templateId > 0;
      this.isDetailsLoaded = !isEdit;
      if (isEdit) {
        this.editItem.laboratoryBillDetailTemplates = response ? response : [];
        this.editItemForm();
        this.isDetailsLoaded = true;
      }
    });
  }
  editItemForm() {
    this.formGroup.controls['templateName'].setValue(this.editItem.templateName ? this.editItem.templateName.toString() : '');
    const billDetails = this.editItem.laboratoryBillDetailTemplates;
    if (!billDetails || billDetails.length === 0) {
      return;
    }
    for (let index = 0; index < billDetails.length; index++) {
      if (index > 0) {
        this.addNewRow();
      }
      if (this.laboratoryBillDetailTemplates.controls[index]['controls'].testId) {
        this.laboratoryBillDetailTemplates.controls[index]['controls'].testId.setValue(billDetails[index].testId.toString());
        this.testDefaultSelectedItems.push(billDetails[index].testId);
      }
      if (this.laboratoryBillDetailTemplates.controls[index]['controls'].itemCost) {
        this.laboratoryBillDetailTemplates.controls[index]['controls'].itemCost.setValue(billDetails[index].itemCost);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getLaboratoryBillTemplateForm();
  }
  /////// This is new /////////////////

  addRowItem() {
    this.addNewRow();
    this.testDefaultSelectedItems.push(0);
  }
  OnSelectedItemChange(event: { id: number; text: string }, rowIndex: number) {
    const newTestId = event.id || 0;
    if (this.laboratoryBillDetailTemplates.controls[rowIndex]['controls'].testId) {
      const drugId = this.laboratoryBillDetailTemplates.controls[rowIndex]['controls'].testId.value;
      if (newTestId === drugId) {
        this.snackBarService.infoNotification('Test', LaboratoryBillTemplateConstants.message.error.alreadyAdded);
        return;
      }
    }
    this.laboratoryBillDetailTemplates.controls[rowIndex]['controls'].testId.setValue(newTestId);
    const detail = this.allTests.filter(dd => dd.id === newTestId);
    if (!detail || detail.length <= 0) {
      return;
    }
    const price = detail[0].sellingPrice;
    this.laboratoryBillDetailTemplates.controls[rowIndex]['controls'].itemCost.setValue(price);
  }
  deleteRowItem(index) {
    this.laboratoryBillDetailTemplates.removeAt(index);
    if (this.testDefaultSelectedItems && this.testDefaultSelectedItems.length > 0) {
      this.testDefaultSelectedItems.splice(index, 1);
    }
  }
  ///////// This is new ////////
  get laboratoryBillDetailTemplates() {
    return this.formGroup.get('laboratoryBillDetailTemplates') as FormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(laboratoryBilling: LaboratoryBillTemplate) {
    if (this.editItem && this.editItem.templateId > 0) {
      laboratoryBilling.templateId = this.editItem.templateId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.setTotalPrice(laboratoryBilling);
    this.laboratoryBillsService.save(laboratoryBilling).subscribe(() => this.closeEdit.emit(true));
  }
  get allowSave() {
    const allRows =
      this.laboratoryBillDetailTemplates && this.laboratoryBillDetailTemplates.controls && this.laboratoryBillDetailTemplates.length > 0;
    let isValidItem = true;
    if (allRows) {
      for (let index = 0; index < this.laboratoryBillDetailTemplates.controls.length; index++) {
        if (!this.laboratoryBillDetailTemplates.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && allRows && isValidItem ? undefined : 'disabled';
  }

  get hasData() {
    return this.allTests && this.allTests.length > 0;
  }
  private setTotalPrice(laboratoryBilling: LaboratoryBillTemplate) {
    let totalPrice = 0.0;
    for (let index = 0; index < laboratoryBilling.laboratoryBillDetailTemplates.length; index++) {
      totalPrice = totalPrice + laboratoryBilling.laboratoryBillDetailTemplates[index].itemCost;
      laboratoryBilling.laboratoryBillDetailTemplates[index].testResult = '';
    }
  }
  private loadLabBillById(): Observable<LaboratoryBillTemplateDetail[]> {
    if (!this.editItem.hasOwnProperty('templateId') || this.editItem.templateId === 0) {
      return of(undefined);
    }
    return this.laboratoryBillsService.loadDetailedItem(this.editItem.templateId);
  }
  private addNewRow() {
    this.laboratoryBillDetailTemplates.push(
      this.formBuilder.group({
        testId: ['', [Validators.required]],
        testResult: ['', [Validators.required]],
        itemCost: ['', [Validators.required]]
      })
    );
  }
}
