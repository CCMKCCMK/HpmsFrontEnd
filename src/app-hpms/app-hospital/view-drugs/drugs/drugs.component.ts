import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Drugs } from './model/drugs';
import { DrugsService } from '../services/drugs.service';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { DrugTax } from './model/drug-tax.model';
import { DrugTaxService } from '../services/drug-tax.service';
import { TaxMasterService } from 'app-hpms/app-admin/admin/tax-master/service/tax-master.service';
import { TaxMaster } from 'app-hpms/app-admin/admin/tax-master/model/tax-master.model';
import { forkJoin, Observable, of } from 'rxjs';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { concatMap, map, tap } from 'rxjs/operators';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { DrugsConstants } from '../constants/drugs-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DrugDosage } from 'app-hpms/app-admin/prescription-management/model/drug-dosage.model';
import { DrugDosageService } from 'app-hpms/app-admin/prescription-management/services/drug-dosage.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { VendorManagementService } from 'app-hpms/app-admin/vendor-management/services/vendor-management.service';
import { VendorDetails } from 'app-hpms/app-admin/vendor-management/model/vendor-details.model';
import { AppSelectOptionKeys } from '@shared/custom-controls/model/app-select-option-keys';

@Component({
  selector: 'hpms-drugs',
  templateUrl: './drugs.component.html',
  styleUrls: ['./drugs.component.scss'],
  providers: [DrugsService, DrugTaxService, TaxMasterService, DrugDosageService, VendorManagementService]
})
export class DrugsComponent implements OnInit {
  formGroup: FormGroup;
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
  selectedTax: any;
  columnDefinition: GridColumns[] = [];
  selectedDrugDosageValue: string;
  data: Drugs;
  allVendors: VendorDetails[] = [];
  selectedVendor: number;
  vendorKeys: AppSelectOptionKeys = { textField: 'vendorname', valueField: 'vendorid' };
  @Input() set dataSource(value: any) {
    this.data = value;
    this.loadDefaults();
  }
  constructor(
    private drugsService: DrugsService,
    private formBuilderService: HpmsFormBuilderService,
    private drugTaxService: DrugTaxService,
    private drugDosageService: DrugDosageService,
    private taxMasterService: TaxMasterService,
    private snackBarService: SnackBarService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private vendorManagementService: VendorManagementService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.drugs);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  dataForm() {
    this.selectedManufacturingDate = this.data.manufactureDate
      ? new Date(this.data.manufactureDate)
      : new Date(this.dt.getFullYear() - 1, 1, 1);
    this.selectedExpiryDate = this.data.expiryDate ? new Date(this.data.expiryDate) : new Date(this.dt.getFullYear() + 1, 1, 1);
    this.selectedOrderDate = this.data.orderDate ? new Date(this.data.orderDate) : new Date();
    this.formGroup.controls['drugName'].setValue(this.data.drugName ? this.data.drugName : '');
    this.formGroup.controls['manufactureDate'].setValue(this.selectedManufacturingDate);
    this.formGroup.controls['expiryDate'].setValue(this.selectedExpiryDate);
    this.formGroup.controls['orderDate'].setValue(this.selectedOrderDate);
    this.formGroup.controls['buyingPrice'].setValue(this.data.buyingPrice ? this.data.buyingPrice.toString() : '');
    this.formGroup.controls['sellingPrice'].setValue(this.data.sellingPrice ? this.data.sellingPrice.toString() : '');
    this.formGroup.controls['orderCount'].setValue(this.data.orderCount ? this.data.orderCount.toString() : '');
    this.formGroup.controls['rackNumber'].setValue(this.data.rackNumber ? this.data.rackNumber.toString() : '');
    this.selectedVendor = this.data.vendorId ? this.data.vendorId : -1;
    this.formGroup.controls['vendorId'].setValue(this.selectedVendor);
    this.formGroup.controls['neworders'].setValue(this.data.neworders ? this.data.neworders : '');
    this.formGroup.controls['strength'].setValue(this.data.strength ? this.data.strength : '');
  }
  createForm() {
    this.formGroup = this.formBuilderService.getDrugForm();
  }
  // selectedDosage(event) {
  //   this.formGroup.controls['dosagePower'].setValue(event.value);
  // }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  get displayTax() {
    return this.data && this.data.drugId > 0;
  }
  onSubmit(drug: Drugs) {
    if (this.data && this.data.drugId > 0) {
      drug.drugId = this.data.drugId;
      drug.availableOrder = this.data.availableOrder;
    }
    drug.vendorId = this.selectedVendor || null;
    const isValidDrug = this.validateDrugDosage();
    if (!this.formGroup.valid || !isValidDrug) {
      return;
    }
    this.drugsService.saveDrugs(drug).subscribe();
  }
  OnSelectedVendorChange($event: VendorDetails) {
    if ($event) {
      this.selectedVendor = $event.vendorid;
    }
  }
  onGridRowSelect($event) {
    const dTaxId = $event.data.dtaxid;
    this.deleteTax(dTaxId);
  }
  get disableOrder() {
    return this.data && this.data.drugId > 0;
  }
  private loadDefaults() {
    this.manuFactMinDate = new Date(this.dt.getFullYear() - 2, 1, 1);
    this.manuFactMaxDate = new Date(this.dt.setDate(this.dt.getDate() + 2));
    this.expiryMinDate = new Date(this.dt.getFullYear(), 1, 1);
    const expMxDate = '01/01/' + this.dt.getFullYear() + 10;
    this.expiryMaxDate = new Date(expMxDate);

    this.createForm();
    forkJoin([
      this.taxMasterService.getAll(),
      this.loadDrugTax(),
      this.drugTaxService.getGridSettings(),
      this.loadDrugDosage(),
      this.loadVendors()
    ]).subscribe(response => {
      this.allTaxDetails = response[0];
      this.allDrugTaxDetails = response[1];
      this.columnDefinition = response[2];
      if (this.data?.drugId > 0) {
        this.dataForm();
      }
    });
  }
  onTaxChange($event) {
    this.selectedTax = $event;
  }
  saveTax() {
    if (!this.selectedTax || this.selectedTax === '-1') {
      this.snackBarService.infoNotification('Tax', DrugsConstants.message.error.selectDrugTaxError);
      return;
    }
    const isExists = this.allDrugTaxDetails.find(x => x.taxId === parseInt(this.selectedTax, 10));
    if (isExists) {
      this.snackBarService.infoNotification('Tax', DrugsConstants.message.error.alreaydDrugTaxMappedError);
      return;
    }
    const taxId = this.selectedTax;
    this.drugTaxService
      .save({ drugId: this.data.drugId, taxId: taxId })
      .pipe(concatMap(() => this.loadDrugTax()))
      .subscribe(response => {
        this.allDrugTaxDetails = response;
      });
  }
  private deleteTax(dTaxId) {
    this.drugTaxService
      .delete(dTaxId)
      .pipe(concatMap(() => this.loadDrugTax()))
      .subscribe(response => {
        this.allDrugTaxDetails = response;
      });
  }
  private loadDrugTax(): Observable<DrugTax[]> {
    if (!this.data || !this.data.drugId || this.data.drugId === 0) {
      return of([]);
    }
    return this.drugTaxService.getAll(this.data.drugId);
  }
  private loadDrugDosage() {
    return this.drugDosageService.getAll().pipe(
      map(response => {
        this.allDosages = response;
        this.setDrugDosageOnEdit();
      })
    );
  }
  private setDrugDosageOnEdit() {
    if (this.data && this.data.drugId > 0) {
      this.selectedDrugDosageValue = this.data.dosagepower ? this.data.dosagepower : undefined;
      this.formGroup.controls['dosagepower'].setValue(this.selectedDrugDosageValue);
    }
  }
  private validateDrugDosage(): boolean {
    const dosageValue = this.formGroup.controls['dosagepower'].value;
    if (!dosageValue || dosageValue === '-1') {
      this.snackBarService.errorNotification('Drug', DrugsConstants.message.error.selectDrugDosageError);
      return false;
    }
    return true;
  }
  private loadVendors() {
    return this.vendorManagementService.getAll().pipe(
      tap(vendors => {
        this.allVendors = vendors;
      })
    );
  }
}
