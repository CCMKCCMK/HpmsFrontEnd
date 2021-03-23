import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MedicalTestService } from '../services/medical-test.service';
import { LabMedicalTests } from '../model/lab-medical-tests';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { LabTaxService } from '../services/lab-tax.service';
import { TaxMasterService } from 'app-hpms/app-admin/admin/tax-master/service/tax-master.service';
import { LabTax } from '../model/lab-tax.model';
import { TaxMaster } from 'app-hpms/app-admin/admin/tax-master/model/tax-master.model';
import { GridColumns } from '@shared/custom-controls/model/GridColumns';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { concatMap, concatMapTo, mergeMap } from 'rxjs/operators';
import { Observable, forkJoin, of, from } from 'rxjs';
import { MedicalTestConstants } from '../constants/medical-test-constants';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
@Component({
  selector: 'hpms-medical-test',
  templateUrl: './medical-test.component.html',
  styleUrls: ['./medical-test.component.scss'],
  providers: [LabTaxService, TaxMasterService]
})
export class MedicalTestComponent implements OnInit {
  formGroup: FormGroup;
  allLabTaxDetails: LabTax[] = [];
  allTaxDetails: TaxMaster[] = [];
  selectedTax: TaxMaster;
  columnDefinition: GridColumns[] = [];
  htmlContent = '';
  editorConfig = HpmsGlobalConstant.editorConfig;
  editor = ClassicEditor;
  data: LabMedicalTests = <LabMedicalTests>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.loadDefault();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilderService: HpmsFormBuilderService,
    private medicalTestService: MedicalTestService,
    private labTaxService: LabTaxService,
    private taxMasterService: TaxMasterService,
    private snackBarService: SnackBarService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.medicalTest);
  }

  ngOnInit() {
    this.loadDefault();
  }
  dataForm() {
    this.htmlContent = this.data.normalValue ? this.data.normalValue : '';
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
    labMedicalTest.normalValue = this.htmlContent;
    if (!this.formGroup.valid) {
      return;
    }
    this.medicalTestService
      .saveMedicalTest(labMedicalTest)
      .pipe(
        concatMapTo(testId => {
          return this.saveLabTaxMap(testId);
        })
      )
      .subscribe(() => {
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
  onGridRowSelect($event) {
    const ltaxId = $event.data?.ltaxId || $event.data?.taxId;
    this.deleteTax(ltaxId);
  }
  onTaxChange($event) {
    const selectedTax = this.allTaxDetails.find(x => x?.taxId === parseInt($event));
    this.selectedTax = selectedTax;
  }
  addLabTax() {
    if (!this.selectedTax || this.selectedTax?.taxId === -1) {
      this.snackBarService.infoNotification('Tax', MedicalTestConstants.message.error.selectLabTaxError);
      return;
    }
    const isExists = this.allLabTaxDetails.find(x => x.taxId === this.selectedTax?.taxId);
    if (isExists) {
      this.snackBarService.infoNotification('Tax', MedicalTestConstants.message.error.alreaydLabTaxMappedError);
      return;
    }
    this.allLabTaxDetails.push({ testId: this.data.testId, taxId: this.selectedTax?.taxId, taxName: this.selectedTax?.taxName });
  }

  private deleteTax(dTaxId) {
    if (!this.data || this.data?.testId === 0) {
      const dataSource = this.allLabTaxDetails.filter(x => x.taxId !== dTaxId);
      this.allLabTaxDetails = dataSource;
      return;
    }
    this.labTaxService
      .delete(dTaxId)
      .pipe(concatMap(() => this.loadLabTax()))
      .subscribe(response => {
        this.allLabTaxDetails = response;
      });
  }
  private loadLabTax(): Observable<LabTax[]> {
    if (!this.data || !this.data.testId || this.data.testId === 0) {
      return of([]);
    }
    return this.labTaxService.getAll(this.data.testId);
  }
  private loadDefault() {
    this.createForm();
    forkJoin([this.taxMasterService.getAll(), this.loadLabTax(), this.labTaxService.getGridSettings()]).subscribe(response => {
      this.allTaxDetails = response[0];
      this.allLabTaxDetails = response[1];
      this.columnDefinition = response[2];
      if (this.data !== undefined && this.data.testId > 0) {
        this.dataForm();
      }
    });
  }
  private saveLabTaxMap(testId) {
    if (!this.allLabTaxDetails || this.allLabTaxDetails.length === 0) {
      return of({});
    }
    return from(this.allLabTaxDetails).pipe(mergeMap(labTax => this.labTaxService.save({ testId: testId, taxId: labTax?.taxId })));
  }
}
