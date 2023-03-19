import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Drugs } from './model/drugs';
import { DrugsService } from '../services/drugs.service';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { DrugTax } from './model/drug-tax.model';
import { TaxMasterService } from 'app-hpms/app-admin/admin/tax-master/service/tax-master.service';
import { TaxMaster } from 'app-hpms/app-admin/admin/tax-master/model/tax-master.model';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { tap } from 'rxjs/operators';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DrugDosage } from 'app-hpms/app-admin/prescription-management/model/drug-dosage.model';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { VendorManagementService } from 'app-hpms/app-admin/vendor-management/services/vendor-management.service';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';
import { SelectModel } from 'app-hpms/commons/model/select.model';
import { Extension } from '@shared/extensions/extension';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'hpms-drugs',
  templateUrl: './drugs.component.html',
  styleUrls: ['./drugs.component.scss'],
  providers: [DrugsService, TaxMasterService, VendorManagementService]
})
export class DrugsComponent implements OnInit {
  @Input() set dataSource(value: any) {
    this.data = value;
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
  allDrugTaxDetails: DrugTax[] = [];
  allTaxDetails: TaxMaster[] = [];
  allDosages: DrugDosage[] = [];
  selectedTax: number[];
  columnDefinition: GridColumns[] = [];
  selectedDrugDosageValue: string;
  data: Drugs;
  allVendors: SelectModel[] = [];
  selectedVendor: number;
  vendorKeys: AppSelectOptionKeys = { textField: 'text', valueField: 'value' };
  private _orderBeforeEdit = 0.0;
  constructor(
    private drugsService: DrugsService,
    private formBuilderService: HpmsFormBuilderService,
    private taxMasterService: TaxMasterService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private vendorManagementService: VendorManagementService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.drugs);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  dataForm() {
    this.selectedExpiryDate = this.data.expiryDate ? new Date(this.data.expiryDate) : new Date(this.dt.getFullYear() + 1, 1, 1);
    this.selectedManufacturingDate = this.data.manufactureDate ? new Date(this.data.manufactureDate) : new Date();
    this.selectedOrderDate = this.data.orderDate ? new Date(this.data.orderDate) : new Date();
    this.selectedTax = this.data?.taxIds;
    this.selectedVendor = this.data?.vendorid;
    this._orderBeforeEdit = this.data?.availableOrder ? parseInt(this.data?.availableOrder) : 0;
    this.formGroup.controls['drugName'].setValue(this.data.drugName ? this.data.drugName : '');
    this.formGroup.controls['manufactureDate'].setValue(this.selectedManufacturingDate);
    this.formGroup.controls['expiryDate'].setValue(this.selectedExpiryDate);
    this.formGroup.controls['orderDate'].setValue(this.selectedOrderDate);
    this.formGroup.controls['buyingPrice'].setValue(this.data?.buyingPrice);
    this.formGroup.controls['sellingPrice'].setValue(this.data?.sellingPrice);
    this.formGroup.controls['availableOrder'].setValue(this.data?.availableOrder);
    this.formGroup.controls['rackNumber'].setValue(this.data?.rackNumber);
    this.formGroup.controls['batchno'].setValue(this.data?.batchno);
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
  onSubmit(drug: Drugs) {
    this.setDrugDataBeforSave(drug);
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
    this.drugsService.saveDrugs(drug).subscribe(() => {
      if (this.data?.drugId > 0) {
        this.closeEdit.emit(true);
        return;
      }
      this.data = <Drugs>{};
      this.createForm();
      this.closeEdit.emit(false);
    });
  }
  get existingOrder() {
    return this.formGroup ? this.formGroup?.controls['availableOrder']?.value : 0;
  }
  onTaxChange($event: TaxMaster[]) {
    this.selectedTax = $event?.length > 0 ? $event.map(x => x.taxId) : [];
  }
  OnSelectedVendorChange($event: SelectModel) {
    if ($event) {
      this.selectedVendor = $event.value;
    }
  }
  private loadVendors() {
    return this.vendorManagementService.getVendorList().pipe(
      tap(vendors => {
        this.allVendors = Extension.isValidObject(vendors) ? vendors : undefined;
      })
    );
  }
  get isEditItem() {
    return this.data && this.data.drugId > 0;
  }
  private setDrugDataBeforSave(drug: Drugs) {
    drug.taxIds = this.selectedTax;
    drug.vendorid = this.selectedVendor;
    drug.drugId = this.data.drugId;
    if (this.data && this.data.drugId > 0) {
      const validNewOrder = parseInt(drug?.newOrder) > 0 ? parseInt(drug?.newOrder) : 0;
      const newOrder = validNewOrder + (this._orderBeforeEdit < 0 ? 0 : this._orderBeforeEdit);
      drug.availableOrder = newOrder;
      this.formGroup.controls['availableOrder'].setValue(newOrder);
    }
  }
  private loadDefaults() {
    this.manuFactMinDate = new Date(this.dt.getFullYear() - 2, 1, 1);
    this.manuFactMaxDate = new Date(this.dt.setDate(this.dt.getDate() + 2));
    this.expiryMinDate = new Date(this.dt.getFullYear(), 1, 1);
    const expMxDate = '01/01/' + this.dt.getFullYear() + 10;
    this.expiryMaxDate = new Date(expMxDate);
    this.createForm();
    forkJoin([this.loadVendors(), this.taxMasterService.getAll()]).subscribe(responses => {
      this.allTaxDetails = responses[1];
      if (this.data?.drugId > 0) {
        this.dataForm();
      }
    });
  }
}
