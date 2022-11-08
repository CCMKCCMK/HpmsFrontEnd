import { Component, OnInit, Input, EventEmitter, Output, AfterViewInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MedicalTestService } from '../services/medical-test.service';
import { LabMedicalTests } from '../model/lab-medical-tests';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { TaxMasterService } from 'app-hpms/app-admin/admin/tax-master/service/tax-master.service';
import { TaxMaster } from 'app-hpms/app-admin/admin/tax-master/model/tax-master.model';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
@Component({
  selector: 'hpms-medical-test',
  templateUrl: './medical-test.component.html',
  styleUrls: ['./medical-test.component.scss'],
  providers: [TaxMasterService]
})
export class MedicalTestComponent implements OnInit, AfterViewInit {
  @Input() set dataSource(value: any) {
    this.data = value;
    this.loadDefault();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  formGroup: UntypedFormGroup;
  allTaxDetails: TaxMaster[] = [];
  selectedTax: number[];
  columnDefinition: GridColumns[] = [];
  htmlContent = '';
  displayEditor = false;
  data: LabMedicalTests = <LabMedicalTests>{};
  constructor(
    private formBuilderService: HpmsFormBuilderService,
    private medicalTestService: MedicalTestService,
    private taxMasterService: TaxMasterService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.medicalTest);
  }

  ngOnInit() {
    this.loadDefault();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.displayEditor = true;
    }, 500);
  }
  dataForm() {
    this.htmlContent = this.data.normalValue ? this.data.normalValue : '';
    this.selectedTax = this.data?.taxIds;
    this.formGroup.controls['testName'].setValue(this.data.testName ? this.data.testName : '');
    this.formGroup.controls['displayName'].setValue(this.data.displayName ? this.data.displayName : '');
    this.formGroup.controls['sellingPrice'].setValue(this.data.sellingPrice ? this.data.sellingPrice : '');
    this.formGroup.controls['normalValue'].setValue(this.htmlContent);
  }
  createForm() {
    this.formGroup = this.formBuilderService.getMedicalTestForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(labMedicalTest: LabMedicalTests) {
    if (this.data && this.data.testId > 0) {
      labMedicalTest.isEdit = true;
      labMedicalTest.testId = this.data.testId;
    }
    if (!this.formGroup.valid) {
      return;
    }
    labMedicalTest.taxIds = this.selectedTax;
    this.medicalTestService.saveMedicalTest(labMedicalTest).subscribe(() => {
      if (this.data?.testId > 0) {
        this.closeEdit.emit(true);
        return;
      }
      this.data = <LabMedicalTests>{};
      this.createForm();
      this.closeEdit.emit(false);
    });
  }
  get displayTax() {
    return this.data && this.data.testId > 0;
  }
  onTaxChange($event: TaxMaster[]) {
    this.selectedTax = $event?.length > 0 ? $event.map(x => x.taxId) : [];
  }
  onHtmlOutput($event) {
    if ($event) {
      this.formGroup.controls['normalValue'].setValue($event);
    }
  }
  private loadDefault() {
    this.createForm();
    this.taxMasterService.getAll().subscribe(response => {
      this.allTaxDetails = response;
      if (this.data !== undefined && this.data.testId > 0) {
        this.dataForm();
      }
    });
  }
}
