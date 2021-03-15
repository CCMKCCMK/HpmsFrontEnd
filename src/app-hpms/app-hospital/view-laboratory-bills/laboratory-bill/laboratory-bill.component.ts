import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { LaboratoryBillsService } from '../services/laboratory-bills.service';
import { LaboratoryBilling, LaboratoryBillingDetails } from '../model/laboratory-billing';
import { Observable, of } from 'rxjs';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { LaboratoryBillsConstants } from '../constants/laboratory-bills-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { PdfHelperService } from 'app-hpms/app-hospital/htmlt-pdf/pdf-helper.service';
import { LabMedicalTests } from 'app-hpms/app-hospital/view-medical-tests/model/lab-medical-tests';
import { PatientBooking } from 'app-hpms/app-hospital/patient-management/view-bookings/online-booking/models/patient-booking';
import { LaboratoryBillTemplate } from 'app-hpms/app-templates/components/view-laboratory-bill-template/laboratory-bill-template/model/laboratory-bill-template';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
@Component({
  selector: 'hpms-laboratory-bill',
  templateUrl: './laboratory-bill.component.html',
  styleUrls: ['./laboratory-bill.component.scss'],
  providers: [LaboratoryBillsService]
})
export class LaboratoryBillComponent implements OnInit {
  test: LabMedicalTests = <LabMedicalTests>{};
  editItem: LaboratoryBilling = <LaboratoryBilling>{};
  allTests: any[] = [];
  formGroup: FormGroup;
  dt = new Date();
  selectedPatientValue: string;
  testDefaultSelectedItems: number[] = [];
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  allPatients: PatientBooking[] = [];
  billDetails: LaboratoryBillingDetails[];
  isDetailsLoaded = false;
  private _fromTemplate = false;
  @Input() set dataSource(value: LaboratoryBilling) {
    this.editItem = value;
    this.allTests = value?.allTests;
    this._fromTemplate = false;
  }

  @Input() set templateDataSource(value: LaboratoryBillTemplate) {
    this.allTests = value?.allTests;
    this._fromTemplate = true;
    this.createLaboratoryBillFromTemplate(value?.templateId);
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: FormBuilder,
    private laboratoryBillsService: LaboratoryBillsService,
    private formBuilderService: HpmsFormBuilderService,
    private snackBarService: SnackBarService,
    private pdfHelperService: PdfHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.laboratoryBill);
  }

  ngOnInit() {
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    this.isDetailsLoaded = false;
    this.loadLabBillById().subscribe(response => {
      const isEdit = this.editItem && this.editItem.hasOwnProperty('billId') && this.editItem.billId > 0;
      this.isDetailsLoaded = !isEdit;
      if (isEdit) {
        this.editItem.laboratoryBillingDetails = response ? response : [];
        this.editItemForm();
        this.isDetailsLoaded = true;
      }
    });
  }
  onPrint() {
    this.pdfHelperService.openLaboratoryBill(this.editItem.billId).subscribe();
  }
  editItemForm() {
    this.formGroup.controls['billName'].setValue(this.editItem.billName ? this.editItem.billName.toString() : '');
    this.formGroup.controls['contact'].setValue(this.editItem.contact ? this.editItem.contact.toString() : '');
    const billDetails = this.editItem.laboratoryBillingDetails;
    if (!billDetails || billDetails.length === 0) {
      return;
    }
    for (let index = 0; index < billDetails.length; index++) {
      if (index > 0) {
        this.addNewRow();
      }
      if (this.laboratoryBillingDetails.controls[index]['controls'].testId) {
        this.laboratoryBillingDetails.controls[index]['controls'].testId.setValue(billDetails[index].testId.toString());
        this.testDefaultSelectedItems.push(billDetails[index].testId);
      }
      if (this.laboratoryBillingDetails.controls[index]['controls'].itemCost) {
        this.laboratoryBillingDetails.controls[index]['controls'].itemCost.setValue(billDetails[index].itemCost);
      }
      if (this.laboratoryBillingDetails.controls[index]['controls'].testResult) {
        this.laboratoryBillingDetails.controls[index]['controls'].testResult.setValue(billDetails[index].testResult);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getLaboratoryBillForm();
  }
  /////// This is new /////////////////

  addRowItem() {
    this.addNewRow();
    this.testDefaultSelectedItems.push(0);
  }
  OnSelectedItemChange(event: { id: number; text: string }, rowIndex: number) {
    const newTestId = event.id || 0;
    if (this.laboratoryBillingDetails.controls[rowIndex]['controls'].testId) {
      const drugId = this.laboratoryBillingDetails.controls[rowIndex]['controls'].testId.value;
      if (newTestId === drugId) {
        this.snackBarService.infoNotification('Test', LaboratoryBillsConstants.message.error.alreadyAdded);
        return;
      }
    }
    this.laboratoryBillingDetails.controls[rowIndex]['controls'].testId.setValue(newTestId);
    const detail = this.allTests.filter(dd => dd.id === newTestId);
    if (!detail || detail.length <= 0) {
      return;
    }
    const price = detail[0].sellingPrice;
    this.laboratoryBillingDetails.controls[rowIndex]['controls'].itemCost.setValue(price);
  }
  deleteRowItem(index) {
    this.laboratoryBillingDetails.removeAt(index);
    if (this.testDefaultSelectedItems && this.testDefaultSelectedItems.length > 0) {
      this.testDefaultSelectedItems.splice(index, 1);
    }
  }
  ///////// This is new ////////
  get laboratoryBillingDetails() {
    return this.formGroup.get('laboratoryBillingDetails') as FormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(laboratoryBilling: LaboratoryBilling) {
    laboratoryBilling.createdDate = laboratoryBilling.billDate = new Date();
    if (this.editItem && this.editItem.billId > 0) {
      laboratoryBilling.billId = this.editItem.billId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.setTotalPrice(laboratoryBilling);
    this.laboratoryBillsService.save(laboratoryBilling).subscribe(() => this.closeEdit.emit(true));
  }
  get allowSave() {
    const allRows = this.laboratoryBillingDetails && this.laboratoryBillingDetails.controls && this.laboratoryBillingDetails.length > 0;
    let isValidItem = true;
    if (allRows) {
      for (let index = 0; index < this.laboratoryBillingDetails.controls.length; index++) {
        if (!this.laboratoryBillingDetails.controls[index].valid) {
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
  get allowBillRowDelete(): boolean {
    return !this._fromTemplate;
  }
  private setTotalPrice(laboratoryBilling: LaboratoryBilling) {
    let totalPrice = 0.0;
    for (let index = 0; index < laboratoryBilling.laboratoryBillingDetails.length; index++) {
      totalPrice = totalPrice + laboratoryBilling.laboratoryBillingDetails[index].itemCost;
    }
    laboratoryBilling.billAmount = totalPrice;
  }
  private loadLabBillById(): Observable<LaboratoryBillingDetails[]> {
    if (!this.editItem.hasOwnProperty('billId') || this.editItem.billId === 0) {
      return of(undefined);
    }
    return this.laboratoryBillsService.loadDetailedItem(this.editItem.billId);
  }
  private addNewRow() {
    this.laboratoryBillingDetails.push(
      this.formBuilder.group({
        testId: ['', [Validators.required]],
        testResult: ['', [Validators.required]],
        itemCost: ['', [Validators.required]]
      })
    );
  }
  private createLaboratoryBillFromTemplate(templateId) {
    this.laboratoryBillsService.loadLaboratoryBillByTemplateId(templateId).subscribe(res => {
      this.editItem = res;
      this.editItemForm();
      this.isDetailsLoaded = true;
    });
  }
}
