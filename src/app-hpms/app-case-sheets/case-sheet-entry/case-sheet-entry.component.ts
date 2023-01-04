import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PatientCaseSheet } from '../models/patient-case-sheet.model';
import { PatientCaseSheetService } from '../services/patient-case-sheet.service';

@Component({
  selector: 'hpms-case-sheet-entry',
  templateUrl: './case-sheet-entry.component.html',
  styleUrls: ['./case-sheet-entry.component.scss'],
  providers: [PatientCaseSheetService]
})
export class CaseSheetEntryComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: PatientCaseSheet = <PatientCaseSheet>{};
  selectedFileDate: any;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientCaseSheetService: PatientCaseSheetService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private fieldHelperService: FieldHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.caseSheets);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedFileDate = this.fieldHelperService.formatDateValue(this.data?.fileDate);
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['csid'].setValue(this.data?.csid);
    this.formGroup.controls['patientid'].setValue(this.data?.patientid);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this.formGroup.controls['description'].setValue(this.data?.description);
    this.formGroup.controls['patientCsUniqId'].setValue(this.data?.patientCsUniqId);
    this.formGroup.controls['fileDate'].setValue(this.selectedFileDate);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientCaseSheetForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  fileDateChange($event) {
    this.selectedFileDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['fileDate'].setValue($event);
    }
  }
  onSubmit(data: PatientCaseSheet) {
    if (!this.formGroup.valid || !this.data) {
      return;
    }
    if (this.data?.csid > 0) {
      data.csid = this.data.csid;
    }
    this.patientCaseSheetService.save(data).subscribe(caseSheetId => {
      this.data.csid = caseSheetId;
      this.closeEdit.emit(false);
    });
  }
  get caseSheetId() {
    return this.data?.csid;
  }
  private loadDefaults() {
    if (this.data && this.data.csid > 0) {
      this.editDataForm();
    }
  }
}
