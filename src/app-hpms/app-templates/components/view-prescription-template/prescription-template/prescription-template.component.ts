import { HpmsFormBuilderService } from '../../../../../reusables/form-builder.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PrescriptionTemplateService } from '../services/prescription-template.service';
import { PrescriptionTemplate } from './model/prescription-template';
import { PrescriptionTemplateDetail } from './model/prescription-template-detail';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { PrescriptionTemplateConstants } from '../constants/prescription-template-constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { DrugsDropDown } from 'app-hpms/app-hospital/view-drugs/drugs/model/drugs-drop-down-model';

@Component({
  selector: 'hpms-prescription-template',
  templateUrl: './prescription-template.component.html',
  styleUrls: ['./prescription-template.component.scss'],
  providers: [PrescriptionTemplateService]
})
export class PrescriptionTemplateComponent implements OnInit {
  formGroup: FormGroup;
  dt = new Date();
  editPrescription: PrescriptionTemplate = <PrescriptionTemplate>{};
  selectedDrugValue: string;
  allDrugs: DrugsDropDown[] = [];
  optionKeys: AppSelectOptionKeys = { valueField: 'id', textField: 'text' };
  allFrequency: string[] = [];
  prescTemplateDetails: PrescriptionTemplateDetail[];
  isDetailsLoaded = false;
  selectedFrequency: string;
  quantity: number = 0;
  instructions: string;
  private selectedDrug: DrugsDropDown;
  private _modalId = '';
  @Input() set dataSource(value: PrescriptionTemplate) {
    this.editPrescription = value;
    this.allDrugs = value?.allDrugs;
    this.allFrequency = value?.allFrequency;
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: FormBuilder,
    private formBuilderService: HpmsFormBuilderService,
    private prescriptionTemplateService: PrescriptionTemplateService,
    private snackBarService: SnackBarService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.prescriptionTemplate);
  }
  ngOnInit() {
    this.isDetailsLoaded = false;
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    const isEdit = this.editPrescription && this.editPrescription.prescTempId > 0;
    this.isDetailsLoaded = !isEdit;
    if (isEdit) {
      this.editPrescriptionForm();
    }
  }
  editPrescriptionForm() {
    // Set From Array with edit details
    this.prescriptionTemplateService.loadPrescriptionDetailsById(this.editPrescription.prescTempId).subscribe(res => {
      this.prescTemplateDetails = res;
      this.editDetails();
      this.isDetailsLoaded = true;
    });
  }
  editDetails() {
    this.formGroup.controls['templateName'].setValue(this.editPrescription.templateName ? this.editPrescription.templateName : '');
    this.formGroup.controls['isActive'].setValue(this.editPrescription.isActive ? this.editPrescription.isActive : '');
    for (let index = 0; index < this.prescTemplateDetails.length; index++) {
      this.addNewRow();
      if (this.prescTemplateDetails[index].drugId) {
        this.prescriptionTemplateDetails.controls[index]['controls'].drugId.setValue(this.prescTemplateDetails[index].drugId.toString());
      }
      if (this.prescTemplateDetails[index].medicineCount) {
        this.prescriptionTemplateDetails.controls[index]['controls'].medicineCount.setValue(this.prescTemplateDetails[index].medicineCount);
      }
      if (this.prescTemplateDetails[index].frequency) {
        this.prescriptionTemplateDetails.controls[index]['controls'].frequency.setValue(this.prescTemplateDetails[index].frequency);
      }
      if (this.prescTemplateDetails[index].instructions) {
        this.prescriptionTemplateDetails.controls[index]['controls'].instructions.setValue(this.prescTemplateDetails[index].instructions);
      }
    }
  }
  createForm() {
    this.formGroup = this.formBuilderService.getPrescriptionTemplateForm();
  }
  /////// This is new /////////////////

  OnSelectedItemMedicineChange($event) {
    this.selectedDrug = $event;
  }
  addDrug() {
    if (!this.allowNewDrug) {
      return;
    }
    if (!this.selectedDrug || this.selectedDrug?.id <= 0) {
      return;
    }
    if (!this.selectedFrequency || this.selectedFrequency.toLowerCase() === 'none') {
      this.snackBarService.infoNotification('Medicine', PrescriptionTemplateConstants.message.error.inValidFrequency);
      return;
    }
    if (this.quantity <= 0) {
      this.snackBarService.infoNotification('Medicine', PrescriptionTemplateConstants.message.error.inValidQuantity);
      return;
    }
    this.addNewRow();
    this.resetEntryAfterAdd();
  }
  get modalId() {
    return this._modalId;
  }
  onModalClose() {
    this._modalId = '';
  }
  getMedicineNameById(control: AbstractControl) {
    if (this.allDrugs && this.allDrugs.length > 0) {
      const id = control?.value['drugId'] ? parseInt(control?.value['drugId']) : 0;
      const medicine = this.allDrugs.find(x => x.id === id);
      return medicine ? medicine.medicineName : '';
    }
    return '';
  }
  get displayPrescriptionList(): boolean {
    return (
      this.prescriptionTemplateDetails && this.prescriptionTemplateDetails.controls && this.prescriptionTemplateDetails.controls.length > 0
    );
  }

  deleteDrug(index) {
    this.prescriptionTemplateDetails.removeAt(index);
  }
  ///////// This is new ////////
  get prescriptionTemplateDetails() {
    return this.formGroup.get('prescriptionTemplateDetails') as FormArray;
  }
  ///////////End ////////////////
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  onSubmit(prescription: PrescriptionTemplate) {
    if (this.editPrescription && this.editPrescription.prescTempId > 0) {
      prescription.prescTempId = this.editPrescription.prescTempId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.prescriptionTemplateService.save(prescription).subscribe(() => this.closeEdit.emit(true));
  }
  private get allowNewDrug(): boolean {
    const newDrugId = this.selectedDrug.id || 0;
    for (let index = 0; index < this.prescriptionTemplateDetails.controls.length; index++) {
      const control = this.prescriptionTemplateDetails.controls[index]['controls'].drugId;
      if (newDrugId === control?.value) {
        this.snackBarService.infoNotification('Medicine', PrescriptionTemplateConstants.message.error.alreadyAdded);
        return false;
      }
    }
    return true;
  }

  private addNewRow() {
    this.prescriptionTemplateDetails.push(
      this.formBuilder.group({
        drugId: [this.selectedDrug?.id, [Validators.required]],
        medicineCount: [this.quantity, [Validators.required, Validators.min(1)]],
        frequency: [this.selectedFrequency, [Validators.required]],
        instructions: [this.instructions]
      })
    );
  }
  openNewDrugDialog() {
    this._modalId = '';
    this.openModal('drugModel');
  }
  openNewDrugFrequency() {
    this._modalId = '';
    this.openModal('frequencyModal');
  }

  get hasData() {
    return this.allDrugs && this.allDrugs.length > 0 && this.allFrequency && this.allFrequency.length > 0;
  }
  get allowSave() {
    const allRows =
      this.prescriptionTemplateDetails && this.prescriptionTemplateDetails.controls && this.prescriptionTemplateDetails.length > 0;
    let isValidItem = true;
    if (allRows) {
      for (let index = 0; index < this.prescriptionTemplateDetails.controls.length; index++) {
        if (!this.prescriptionTemplateDetails.controls[index].valid) {
          isValidItem = false;
          break;
        }
      }
    }
    return this.formGroup.valid && allRows && isValidItem ? undefined : 'disabled';
  }
  private openModal(modalId: string) {
    setTimeout(() => {
      this._modalId = modalId;
    }, 300);
  }
  private resetEntryAfterAdd() {
    this.quantity = 0;
    this.instructions = '';
    this.selectedFrequency = undefined;
  }
}
