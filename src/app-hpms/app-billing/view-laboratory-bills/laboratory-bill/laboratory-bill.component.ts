import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, UntypedFormArray, AbstractControl } from '@angular/forms';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { LaboratoryBillsService } from '../services/laboratory-bills.service';
import { LaboratoryBilling, LaboratoryBillingDetails } from '../model/laboratory-billing';
import { forkJoin, Observable, of } from 'rxjs';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { LaboratoryBillsConstants } from '../constants/laboratory-bills-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { PatientBooking } from 'app-hpms/app-in-patient-management/patient-management/view-bookings/online-booking/models/patient-booking';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { LaboratoryBillPrintHelperService } from '../services/laboratory-bill-print-helper.service';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { LabMedicalTests } from 'app-hpms/app-billing/view-medical-tests/model/lab-medical-tests';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { LaboratoryBillTemplate } from 'app-hpms/app-billing/view-laboratory-bill-template/laboratory-bill-template/model/laboratory-bill-template';
import { BaseTaxCalculatorService } from 'app-hpms/commons/services/base-tax-calculator.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
@Component({
  selector: 'hpms-laboratory-bill',
  templateUrl: './laboratory-bill.component.html',
  styleUrls: ['./laboratory-bill.component.scss'],
  providers: [LaboratoryBillsService]
})
export class LaboratoryBillComponent implements OnInit {
  @Input() patientId: number;
  @Input() patientName: string;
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
  test: LabMedicalTests = <LabMedicalTests>{};
  editItem: LaboratoryBilling = <LaboratoryBilling>{};
  allTests: InvoiceDropDown[] = [];
  formGroup: UntypedFormGroup;
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  allPatients: PatientBooking[] = [];
  billDetails: LaboratoryBillingDetails[];
  isDetailsLoaded = false;
  itemCost: number = 0;
  testResult: string = '';
  discountAmount: number = 0;
  selectedDoctorValue: string;
  allDoctors: DoctorsMaster[] = [];
  private selectedTest: InvoiceDropDown;
  private _fromTemplate = false;
  private _showThermalPrint = false;
  private _thermalPrintData: ThermalPrintData;
  private _disableSaveOnSubmit = false;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private laboratoryBillsService: LaboratoryBillsService,
    private formBuilderService: HpmsFormBuilderService,
    private snackBarService: SnackBarService,
    private dateFieldHelperService: DateFieldHelperService,
    private laboratoryBillPrintHelperService: LaboratoryBillPrintHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private doctorManagementService: DoctorManagementService,
    private baseTaxCalculatorService: BaseTaxCalculatorService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.laboratoryBill);
  }

  ngOnInit() {
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    this.isDetailsLoaded = false;
    forkJoin([this.doctorManagementService.getAll(), this.loadLabBillById()]).subscribe(responses => {
      this.allDoctors = responses[0] || [];
      this.selectedDoctorValue = this.allDoctors?.length > 0 ? this.allDoctors[0].name : '';
      const isEdit = this.editItem && this.editItem.hasOwnProperty('billId') && this.editItem?.billId > 0;
      this.isDetailsLoaded = !isEdit;
      if (isEdit) {
        this.editItem.laboratoryBillingDetails = responses[1] ? responses[1] : [];
        this.editItemForm();
        this.isDetailsLoaded = true;
      }
    });
  }
  onPrint($event: PrintAction) {
    this.laboratoryBillPrintHelperService.print(this.editItem, $event);
  }
  onThermalPrint() {
    this._showThermalPrint = false;
    this.laboratoryBillPrintHelperService.getThermalPrint(this.editItem).subscribe(data => {
      this._thermalPrintData = data;
      this._showThermalPrint = true;
    });
  }
  editItemForm() {
    this.formGroup.controls['billName'].setValue(this.editItem.billName ? this.editItem.billName.toString() : '');
    this.formGroup.controls['contact'].setValue(this.editItem.contact ? this.editItem.contact.toString() : '');
    this.selectedDoctorValue = this.editItem?.prescribedDoctor;
    this.formGroup.controls['prescribedDoctor'].setValue(this.editItem?.prescribedDoctor);
    const billDetails = this.editItem.laboratoryBillingDetails;
    if (!billDetails || billDetails.length === 0) {
      return;
    }
    for (let index = 0; index < billDetails.length; index++) {
      this.addNewRow();
      if (this.laboratoryBillingDetails.controls[index]['controls'].testId) {
        this.laboratoryBillingDetails.controls[index]['controls'].testId.setValue(billDetails[index].testId.toString());
      }
      if (this.laboratoryBillingDetails.controls[index]['controls'].itemCost) {
        this.laboratoryBillingDetails.controls[index]['controls'].itemCost.setValue(billDetails[index].itemCost);
      }
      if (this.laboratoryBillingDetails.controls[index]['controls'].testResult) {
        this.laboratoryBillingDetails.controls[index]['controls'].testResult.setValue(billDetails[index].testResult);
      }
      if (this.laboratoryBillingDetails.controls[index]['controls'].discountAmount) {
        this.laboratoryBillingDetails.controls[index]['controls'].discountAmount.setValue(billDetails[index].discountAmount);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getLaboratoryBillForm();
    if (this.patientId > 0) {
      this.formGroup.controls['billName'].setValue(this.patientName);
    }
  }
  /////// This is new /////////////////
  getTestNameById(control: AbstractControl) {
    if (this.allTests && this.allTests.length > 0) {
      const id = control?.value['testId'] ? parseInt(control?.value['testId']) : 0;
      const medicine = this.allTests.find(x => x.id === id);
      return medicine ? medicine.text : '';
    }
    return '';
  }
  addRowItem() {
    if (!this.allowNewTest) {
      return;
    }
    if (!this.selectedTest || this.selectedTest?.id <= 0) {
      return;
    }
    this.discountAmount = 0;
    this.addNewRow();
    this.testResult = '';
  }
  OnSelectedTestItemChange($event) {
    this.selectedTest = $event;
    this.calculateTestPrice();
  }
  calculateTestPrice() {
    if (this.selectedTest?.sellingPrice) {
      this.itemCost = this.selectedTest?.sellingPrice;
    }
  }
  deleteRowItem(index) {
    this.laboratoryBillingDetails.removeAt(index);
  }

  get showThermalPrint(): boolean {
    return this._showThermalPrint;
  }
  get thermalPrintData(): ThermalPrintData {
    return this._thermalPrintData;
  }
  ///////// This is new ////////
  get laboratoryBillingDetails() {
    return this.formGroup.get('laboratoryBillingDetails') as UntypedFormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onModalClose($event) {
    this._showThermalPrint = false;
  }
  onSubmit(laboratoryBilling: LaboratoryBilling) {
    if (this._disableSaveOnSubmit) {
      return;
    }
    laboratoryBilling.createdDate = laboratoryBilling.billDate = new Date();
    if (this.editItem && this.editItem.billId > 0) {
      laboratoryBilling.billId = this.editItem.billId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    laboratoryBilling.billAmount = this.billTotal;
    laboratoryBilling.patientId = this.patientId || null;
    this._disableSaveOnSubmit = true;
    this.laboratoryBillsService.save(laboratoryBilling).subscribe(() => {
      this._disableSaveOnSubmit = false;
      this.closeEdit.emit(true);
    });
  }
  get allowSave() {
    if (this._disableSaveOnSubmit) {
      return 'disabled';
    }
    let isValidItem = true;
    if (this.displayRowList) {
      for (let index = 0; index < this.laboratoryBillingDetails.controls.length; index++) {
        if (!this.laboratoryBillingDetails.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && this.displayRowList && isValidItem ? undefined : 'disabled';
  }
  get displayRowList(): boolean {
    return this.laboratoryBillingDetails?.controls?.length > 0;
  }
  get hasData() {
    return this.allTests && this.allTests.length > 0;
  }
  get billTotal() {
    if (!this.laboratoryBillingDetails?.controls || this.laboratoryBillingDetails?.controls?.length === 0) {
      return 0.0;
    }
    let totlaPrice = 0.0;
    for (let index = 0; index < this.laboratoryBillingDetails?.controls?.length; index++) {
      const unformattedPrice = this.laboratoryBillingDetails?.controls[index]?.value?.itemCost;
      const formattedPrice = this.dateFieldHelperService.formatFixedPoint(unformattedPrice);
      this.laboratoryBillingDetails.controls[index].value.itemCost = formattedPrice;
      totlaPrice = totlaPrice + formattedPrice;
    }
    return totlaPrice;
  }
  get allowBillRowDelete(): boolean {
    return !this._fromTemplate;
  }
  private get allowNewTest(): boolean {
    const newTestId = this.selectedTest.id || 0;
    for (let index = 0; index < this.laboratoryBillingDetails.controls.length; index++) {
      const control = this.laboratoryBillingDetails.controls[index]['controls'].testId;
      if (newTestId === parseInt(control?.value)) {
        this.snackBarService.infoNotification('Lab', LaboratoryBillsConstants.message.error.alreadyAdded);
        return false;
      }
    }
    return true;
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
        testId: [this.selectedTest?.id, [Validators.required]],
        testResult: [this.testResult, [Validators.required]],
        itemCost: [this.itemCost, [Validators.required]],
        discountAmount: [this.discountAmount]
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
