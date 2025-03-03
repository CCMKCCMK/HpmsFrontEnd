import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, UntypedFormArray, AbstractControl } from '@angular/forms';
import { MedicalBilling, MedicalBillingDetails } from '../model/medical-billing';
import { MedicalBillService } from '../services/medical-bill.service';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { forkJoin, Observable, of } from 'rxjs';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { MedicalBillConstants } from '../constants/medical-bill-constants';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { PatientBooking } from 'app-hpms/app-in-patient-management/patient-management/view-bookings/online-booking/models/patient-booking';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { InvoiceDropDown } from 'app-hpms/commons/model/invoice-drop-down-model';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { MedicalBillPrintHelperService } from '../services/medical-bill-print-helper.service';
import { filter } from 'rxjs/operators';
import { FeildHelperService } from '@shared/services/feild-helper.service';
import { DrugsService } from 'app-hpms/app-billing/view-drugs/services/drugs.service';
import { MedicalBillTemplate } from 'app-hpms/app-billing/view-medical-bill-template/medical-bill-template/model/medical-bill-template';
import { ActivatedRoute, Router } from '@angular/router';
import { MedicalSalesDetailService } from '../services/medical-sales-detail.service';
import { BaseTaxCalculatorService } from 'app-hpms/commons/services/base-tax-calculator.service';
import { DoctorsMaster } from 'app-hpms/app-hospital/app-doctor/model/doctors-master.model';
import { DoctorManagementService } from 'app-hpms/app-hospital/app-doctor/doctor-management/services/doctor-management.service';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-medical-bill',
  templateUrl: './medical-bill.component.html',
  styleUrls: ['./medical-bill.component.scss'],
  providers: [MedicalBillService]
})
export class MedicalBillComponent implements OnInit {
  @Input() patientId: number;
  @Input() patientName: string;
  @Input() fromBooking: boolean;
  @Input() set fromPrescription(value: boolean) {
    this._fromMedicalBill = false;
    this._fromPrescription = value;
  }
  @Input() set dataSource(value: MedicalBilling) {
    this._fromPrescription = false;
    this._fromMedicalBill = false;
    this.editItem = value;
    this.allDrugs = value?.allDrugs;
    this.loadFromPrescription();
  }
  @Input() set templateDataSource(value: MedicalBillTemplate) {
    this._fromPrescription = true;
    this._fromMedicalBill = false;
    this.allDrugs = value?.allDrugs;
    this.createMedicalBillFromTemplate(value.templateId);
  }
  @Output() closeEdit = new EventEmitter<boolean>();

  editItem: MedicalBilling = <MedicalBilling>{};
  allDrugs: InvoiceDropDown[] = [];
  formGroup: UntypedFormGroup;
  allPatients: PatientBooking[] = [];
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  isDetailsLoaded = false;
  batchNumber = '';
  quantity: number = 0;
  itemCost: number = 0;
  taxAmount: number = 0;
  itemDiscountCost: number = 0;
  selectedDoctorValue: string;
  allDoctors: DoctorsMaster[] = [];
  private selectedDrug: InvoiceDropDown;
  private _fromPrescription = false;
  private _fromMedicalBill = false;
  private _disableSaveOnSubmit = false;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private formBuilderService: HpmsFormBuilderService,
    private medicalBillService: MedicalBillService,
    private snackBarService: SnackBarService,
    private medicalBillPrintHelperService: MedicalBillPrintHelperService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private feildHelperService: FeildHelperService,
    private drugsService: DrugsService,
    private activatedRoute: ActivatedRoute,
    private medicalSalesDetailService: MedicalSalesDetailService,
    private baseTaxCalculatorService: BaseTaxCalculatorService,
    private doctorManagementService: DoctorManagementService,
    private helperService: HelperService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.medicalBilling);
  }

  ngOnInit() {
    this._fromMedicalBill = false;
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    if ((!this.fromBooking && id === 0) || id > 0) {
      this._fromMedicalBill = true;
      this.editItem = this.medicalSalesDetailService.medicalBillDetails;
      this.allDrugs = this.editItem?.allDrugs;
    }
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    this.isDetailsLoaded = false;
    forkJoin([this.doctorManagementService.getAll(), this.loadMedicalBillById()]).subscribe(responses => {
      this.allDoctors = responses[0] || [];
      this.selectedDoctorValue = this.allDoctors?.length > 0 ? this.allDoctors[0].name : '';
      const isEdit = this.editItem && this.editItem.hasOwnProperty('billId') && this.editItem?.billId > 0;
      this.isDetailsLoaded = !isEdit;
      if (isEdit) {
        this.editItem.medicalBillingDetails = responses[1] ? responses[1] : [];
        this.editItemForm();
        this.isDetailsLoaded = true;
      }
    });
  }
  onSelectedDoctorChange() {
    const doctor = this.allDoctors?.find(x => x.name === this.selectedDoctorValue);
    if (doctor) {
      if (this.formGroup?.controls) {
        this.formGroup.controls['consultingfee'].setValue(doctor.fee);
      }
    }
  }
  onPrint($event: PrintAction) {
    this.medicalBillPrintHelperService.print(this.editItem, $event);
  }
  editItemForm() {
    this.formGroup.controls['billName'].setValue(this.editItem.billName ? this.editItem.billName.toString() : '');
    this.formGroup.controls['contact'].setValue(this.editItem.contact ? this.editItem.contact.toString() : '');
    this.formGroup.controls['paidAmount'].setValue(this.editItem?.paidAmount);
    this.formGroup.controls['discounPercentage'].setValue(this.editItem?.discountAmount);
    this.selectedDoctorValue = this.editItem?.prescribedDoctor;
    this.formGroup.controls['prescribedDoctor'].setValue(this.editItem?.prescribedDoctor);
    const medicalBillDetails = this.editItem.medicalBillingDetails;
    if (medicalBillDetails && medicalBillDetails.length === 0) {
      return;
    }
    for (let index = 0; index < medicalBillDetails.length; index++) {
      this.addNewRow();
      if (this.medicalBillingDetails.controls[index]['controls'].drugId) {
        this.medicalBillingDetails.controls[index]['controls'].drugId.setValue(medicalBillDetails[index].drugId.toString());
      }
      if (this.medicalBillingDetails.controls[index]['controls'].quantity) {
        this.medicalBillingDetails.controls[index]['controls'].quantity.setValue(medicalBillDetails[index].quantity);
      }
      if (this.medicalBillingDetails.controls[index]['controls'].itemCost) {
        this.medicalBillingDetails.controls[index]['controls'].itemCost.setValue(medicalBillDetails[index].itemCost);
      }
      if (this.medicalBillingDetails.controls[index]['controls'].discountAmount) {
        this.medicalBillingDetails.controls[index]['controls'].discountAmount.setValue(medicalBillDetails[index].discountAmount);
      }
      if (this.medicalBillingDetails.controls[index]['controls'].taxAmount) {
        this.medicalBillingDetails.controls[index]['controls'].taxAmount.setValue(medicalBillDetails[index]?.taxAmount);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getMedicalBillForm();
    if (this.patientId > 0) {
      this.formGroup.controls['billName'].setValue(this.patientName);
    }
  }
  /////// This is new /////////////////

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
    if (
      !this.appCustomSettingsService?.settings?.disableBatchNumberValidation &&
      this.selectedDrug?.batchNumber &&
      this.selectedDrug?.batchNumber?.toLowerCase() !== this.batchNumber?.trim()?.toLowerCase()
    ) {
      this.snackBarService.infoNotification('Batch No', MedicalBillConstants.message.error.inValidBatch);
      return;
    }
    if (this.quantity <= 0) {
      this.snackBarService.infoNotification('Medicine', MedicalBillConstants.message.error.inValidQuantity);
      return;
    }
    this.drugsService.validateAddNewDrug(this.selectedDrug?.id, this.quantity).subscribe(() => {
      this.addNewRow();
      this.quantity = 0;
      this.batchNumber = '';
    });
  }
  calculateMedicinePrice() {
    if (this.selectedDrug?.sellingPrice && this.quantity > 0) {
      const billAmountWithTax = this.baseTaxCalculatorService.calculateTax(
        this.selectedDrug?.sellingPrice,
        this.selectedDrug?.cGstPercent,
        this.selectedDrug?.sGstPercent
      );
      let price = billAmountWithTax?.priceWithoutGst * this.quantity;
      let taxtAmount = billAmountWithTax?.taxtAmount * this.quantity;
      const discounPercentage = this.formGroup.controls['discounPercentage']?.value;
      if (discounPercentage > 0) {
        this.itemDiscountCost = (price * discounPercentage) / 100;
        price = price - this.itemDiscountCost;
      }
      this.itemCost = price;
      this.taxAmount = taxtAmount;
    }
  }

  calculatePrice(pointIndex) {
    const quantityInvalid =
      !this.medicalBillingDetails.controls[pointIndex].value.quantity ||
      isNaN(this.medicalBillingDetails.controls[pointIndex].value.quantity);

    if (quantityInvalid) {
      return;
    }
    const quantityValue = parseFloat(this.medicalBillingDetails.controls[pointIndex].value.quantity);
    if (quantityValue <= 0) {
      // this.snackBarService.infoNotification('Medicine', MedicalBillConstants.message.error.inValidQuantity);
      return;
    }
    const selectedDrug = this.medicalBillingDetails.controls[pointIndex].value.drugId;
    const drugDetail = this.allDrugs.filter(dd => dd.id === parseInt(selectedDrug, 10));
    if (!drugDetail || drugDetail.length <= 0) {
      return;
    }
    const billAmountWithTax = this.baseTaxCalculatorService.calculateTax(
      drugDetail[0].sellingPrice,
      drugDetail[0]?.cGstPercent,
      drugDetail[0]?.sGstPercent
    );
    let price = billAmountWithTax?.priceWithoutGst * quantityValue;
    let taxtAmount = billAmountWithTax?.taxtAmount * quantityValue;
    const discounPercentage = this.formGroup.controls['discounPercentage']?.value;
    if (discounPercentage > 0) {
      this.itemDiscountCost = (price * discounPercentage) / 100;
      price = price - this.itemDiscountCost;
    }
    this.itemCost = price;
    this.taxAmount = this.taxAmount;
    this.medicalBillingDetails.controls[pointIndex]['controls'].taxAmount.setValue(taxtAmount);
    this.medicalBillingDetails.controls[pointIndex]['controls'].itemCost.setValue(price);
    this.medicalBillingDetails.controls[pointIndex]['controls'].discountAmount.setValue(this.itemDiscountCost);
  }
  deleteRowItem(index) {
    this.medicalBillingDetails.removeAt(index);
  }

  get balanceAmountText(): string {
    const paidAmount = this.formGroup.controls['paidAmount']?.value;
    let paidBalance = parseFloat(paidAmount) - this.billTotal;
    if (isNaN(paidBalance)) {
      return 'Remaining amount to be paid : ' + this.billTotal;
    }
    return paidBalance < 0 ? 'Remaining amount to be paid : ' + Math.abs(paidBalance) : 'Remaining balance : ' + paidBalance;
  }

  get medicalBillingDetails() {
    return this.formGroup.get('medicalBillingDetails') as UntypedFormArray;
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onThermalPrint() {
    this.medicalBillPrintHelperService.getThermalPrint(this.editItem).subscribe(data => {});
  }

  onModalClose() {}
  onSubmit(medicalBill: MedicalBilling) {
    if (this._disableSaveOnSubmit) {
      return;
    }
    medicalBill.createdDate = medicalBill.billDate = new Date();
    if (this.editItem?.billId > 0) {
      medicalBill.isEdit = this.editItem.isEdit;
      medicalBill.billId = this.editItem.billId;
    }
    medicalBill.discountAmount = this.formGroup.controls['discounPercentage']?.value;
    if (!this.formGroup.valid) {
      return;
    }
    medicalBill.billAmount = this.billTotal;
    medicalBill.patientId = this.patientId || null;
    this._disableSaveOnSubmit = true;
    this.medicalBillService
      .save(medicalBill)
      .pipe(filter(result => result))
      .subscribe(() => {
        this._disableSaveOnSubmit = false;
        if (this._fromMedicalBill) {
          this.helperService.redirectToRouteWithParam(['layout/billingHome/medicalBilling']);
        }
      });
  }
  get hasData() {
    return this.allDrugs && this.allDrugs.length > 0;
  }
  get allowBillRowDelete(): boolean {
    return !this._fromPrescription;
  }
  get displayRowList(): boolean {
    return this.medicalBillingDetails?.controls?.length > 0;
  }
  getTotalAmount(control: AbstractControl) {
    const itemCost = control?.value['itemCost'] ? parseFloat(control?.value['itemCost']) : 0;
    const taxAmount = control?.value['taxAmount'] ? parseFloat(control?.value['taxAmount']) : 0;
    const total = this.feildHelperService.formatFixedPoint(itemCost + taxAmount);
    return total;
  }
  get allowSave() {
    if (this._disableSaveOnSubmit) {
      return 'disabled';
    }
    let isValidItem = true;
    if (this.displayRowList) {
      for (let index = 0; index < this.medicalBillingDetails.controls.length; index++) {
        if (!this.medicalBillingDetails.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    const paidAmount = this.formGroup.controls['paidAmount']?.value;
    return paidAmount && paidAmount > 0 && this.formGroup.valid && this.displayRowList && isValidItem ? undefined : 'disabled';
  }
  get billTotal() {
    if (!this.medicalBillingDetails?.controls || this.medicalBillingDetails?.controls?.length === 0) {
      return 0.0;
    }
    let totlaPrice = 0.0;
    let taxAmount = 0.0;
    for (let index = 0; index < this.medicalBillingDetails?.controls?.length; index++) {
      const unformattedPrice = this.medicalBillingDetails?.controls[index]?.value?.itemCost;
      const formattedPrice = this.feildHelperService.formatFixedPoint(unformattedPrice);
      this.medicalBillingDetails.controls[index].value.itemCost = formattedPrice;
      totlaPrice = totlaPrice + formattedPrice;
      const unformattedTaxAmount = this.medicalBillingDetails?.controls[index]?.value?.taxAmount;
      const formattedTaxAmount = this.feildHelperService.formatFixedPoint(unformattedTaxAmount);
      taxAmount = taxAmount + formattedTaxAmount;
    }
    return totlaPrice + taxAmount;
  }
  private loadMedicalBillById(): Observable<MedicalBillingDetails[]> {
    if (!this.editItem.hasOwnProperty('billId') || this.editItem.billId === 0) {
      return of(undefined);
    }
    return this.medicalBillService.loadDetailedItem(this.editItem?.billId);
  }
  private get allowNewDrug(): boolean {
    const newDrugId = this.selectedDrug.id || 0;
    for (let index = 0; index < this.medicalBillingDetails.controls.length; index++) {
      const control = this.medicalBillingDetails.controls[index]['controls'].drugId;
      if (newDrugId === parseInt(control?.value)) {
        this.snackBarService.infoNotification('Medicine', MedicalBillConstants.message.error.alreadyAdded);
        return false;
      }
    }
    return true;
  }
  private addNewRow() {
    this.medicalBillingDetails.push(
      this.formBuilder.group({
        drugId: [this.selectedDrug?.id, [Validators.required]],
        quantity: [this.quantity, [Validators.required, Validators.min(1)]],
        itemCost: [this.itemCost, [Validators.required]],
        discountAmount: [this.itemDiscountCost],
        taxAmount: [this.taxAmount]
      })
    );
  }
  private loadFromPrescription() {
    if (!this._fromPrescription) {
      return;
    }
    this.editItemForm();
    this.isDetailsLoaded = true;
  }
  private createMedicalBillFromTemplate(templateId) {
    this.medicalBillService.loadMedicalBillByTemplateId(templateId).subscribe(res => {
      this.editItem = res;
      this.editItemForm();
      this.isDetailsLoaded = true;
    });
  }
}
