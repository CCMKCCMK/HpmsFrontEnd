import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Drugs } from './model/drugs';
import { DrugsService } from '../services/drugs.service';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { tap } from 'rxjs/operators';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DrugDosage } from 'app-hpms/app-billing/model/drug-dosage.model';
import { VendorManagementService } from 'app-hpms/app-purchase-order/vendor-management/services/vendor-management.service';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { Extension } from '@shared/extensions/extension';
import { forkJoin } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { MedicineMaster } from 'app-hpms/app-purchase-order/medicine-list/model/medicine-master.model';
import { MedicineMasterService } from 'app-hpms/app-purchase-order/medicine-list/services/medicine-master.service';
import { HelperService } from '@shared/services/helper.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Component({
  selector: 'hpms-drugs',
  templateUrl: './drugs.component.html',
  styleUrls: ['./drugs.component.scss'],
  providers: [MedicineMasterService, VendorManagementService]
})
export class DrugsComponent implements OnInit {
  @Input() set dataSource(value: any) {
    this.data = value;
    this.loadFromRoute = false;
    this.createForm();
    this.loadDefaults();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  formGroup: UntypedFormGroup;
  dt = new Date();
  expiryMinDate: Date;
  expiryMaxDate: Date;
  manuFactMinDate: Date;
  manuFactMaxDate: Date;
  selectedManufacturingDate: any;
  selectedExpiryDate: any;
  selectedOrderDate: any;
  allDosages: DrugDosage[] = [];
  columnDefinition: GridColumns[] = [];
  selectedDrugDosageValue: string;
  data: Drugs;
  allVendors: SelectModel[] = [];
  selectedVendor: number;
  allMedicines: MedicineMaster[];
  vendorKeys: AppSelectOptionKeys = { textField: 'text', valueField: 'value' };
  private loadFromRoute: boolean = false;
  constructor(
    private drugsService: DrugsService,
    private medicineMasterService: MedicineMasterService,
    private dateFieldHelperService: DateFieldHelperService,
    private formBuilderService: HpmsFormBuilderService,
    private vendorManagementService: VendorManagementService,
    private activatedRoute: ActivatedRoute,
    private helperService: HelperService
  ) {}

  ngOnInit() {
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    if (id === 0 || id > 0) {
      this.createForm();
      this.loadFromRoute = false;
      this.drugsService.loadMedicineById(id).subscribe(medicineDetail => {
        this.data = medicineDetail;
        this.loadDefaults();
      });
    }
  }
  setDataForEditForm() {
    this.selectedExpiryDate = this.data.expiryDate ? new Date(this.data.expiryDate) : new Date(this.dt.getFullYear() + 1, 1, 1);
    this.selectedManufacturingDate = this.data.manufactureDate
      ? this.dateFieldHelperService.formatDateValue(this.data.manufactureDate)
      : new Date();
    this.selectedOrderDate = this.data.orderDate ? this.dateFieldHelperService.formatDateValue(this.data.orderDate) : new Date();
    this.selectedVendor = this.data?.vendorid;
    this.formGroup.controls['drugId'].setValue(this.data?.drugId);
    this.formGroup.controls['drugName'].setValue(this.data?.drugName);
    this.formGroup.controls['manufactureDate'].setValue(this.selectedManufacturingDate);
    this.formGroup.controls['expiryDate'].setValue(this.selectedExpiryDate);
    this.formGroup.controls['orderDate'].setValue(this.selectedOrderDate);
    this.formGroup.controls['buyingPrice'].setValue(Math.round(this.data?.buyingPrice));
    this.formGroup.controls['sellingPrice'].setValue(Math.round(this.data?.sellingPrice));
    this.formGroup.controls['availableOrder'].setValue(this.data?.availableOrder);
    this.formGroup.controls['rackNumber'].setValue(this.data?.rackNumber);
    this.formGroup.controls['batchno'].setValue(this.data?.batchno);
    this.formGroup.controls['vendorid'].setValue(this.data?.vendorid);
  }

  createForm() {
    this.formGroup = this.formBuilderService.getDrugForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  orderDateChange($event) {
    this.selectedOrderDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['orderDate'].setValue($event);
    }
  }
  manufacturedChange($event) {
    this.selectedManufacturingDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['manufactureDate'].setValue($event);
    }
  }
  expiryDateChange($event) {
    this.selectedExpiryDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['expiryDate'].setValue($event);
    }
  }

  OnSelectedMedicineChange($event: MedicineMaster) {
    if ($event) {
      this.formGroup.controls.drugName.setValue($event?.medicinename);
    }
  }
  onSubmit(drug: Drugs) {
    if (!this.formGroup.valid) {
      return;
    }
    if (!drug?.drugId || drug?.drugId <= 0) {
      const availableOrder = parseInt(this.formGroup.controls['availableOrder']?.value);
      if (availableOrder <= 0) {
        this.drugsService.displayErrorNotification('', 'Please enter valid order count');
        return;
      }
    }
    if (drug?.drugId > 0) {
      drug.availableOrder += parseInt(drug?.newOrder) || 0;
    }

    this.drugsService.saveDrugs(drug).subscribe(medicineId => {
      this.data.drugId = medicineId;
      if (this.loadFromRoute) {
        this.helperService.reloadRouteByUrl('/#/layout/billingHome/editMedicine/' + medicineId);
      } else {
        this.closeEdit.emit(true);
      }
    });
  }
  get selectedMedicine(): string {
    return this.data?.drugName;
  }
  get existingOrder() {
    return this.formGroup ? this.formGroup?.controls['availableOrder']?.value : 0;
  }
  OnSelectedVendorChange($event: SelectModel) {
    if ($event) {
      this.formGroup.controls.vendorid.setValue($event.value);
    }
  }
  get isEditItem() {
    return this.data && this.data.drugId > 0;
  }
  private loadVendors() {
    return this.vendorManagementService.getVendorList().pipe(
      tap(vendors => {
        this.allVendors = Extension.isValidObject(vendors) ? vendors : undefined;
      })
    );
  }
  private loadDefaults() {
    this.manuFactMinDate = new Date(this.dt.getFullYear() - 2, 1, 1);
    this.manuFactMaxDate = new Date(this.dt.setDate(this.dt.getDate() + 2));
    this.expiryMinDate = new Date(this.dt.getFullYear(), 1, 1);
    const expMxDate = '01/01/' + this.dt.getFullYear() + 10;
    this.expiryMaxDate = new Date(expMxDate);
    forkJoin([this.loadVendors(), this.medicineMasterService.getAll('all')]).subscribe(responses => {
      this.allMedicines = Extension.isValidObject(responses[1]) ? responses[1] : undefined;
      if (this.data?.drugId > 0) {
        this.setDataForEditForm();
      }
    });
  }
}
