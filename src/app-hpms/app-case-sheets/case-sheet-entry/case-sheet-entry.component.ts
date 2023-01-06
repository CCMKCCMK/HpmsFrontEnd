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
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  formGroup: UntypedFormGroup;
  data: PatientCaseSheet = <PatientCaseSheet>{};
  selectedFileDate: any;
  selectedDob: any;
  selectedGender: string;
  selectedDisorder: string;
  genderList: String[] = [];
  addictedList: String[] = [];
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientCaseSheetService: PatientCaseSheetService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private fieldHelperService: FieldHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.caseSheets);
  }

  ngOnInit() {
    this.genderList = this.patientCaseSheetService.genders;
    this.addictedList = this.patientCaseSheetService.addictedToList;
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedGender = this.data?.sex;
    const selectedDob = this.data?.dob;
    this.selectedDob = this.fieldHelperService.formatDateValue(selectedDob);
    this.selectedFileDate = this.fieldHelperService.formatDateValue(this.data?.fileDate);
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['csid'].setValue(this.data?.csid);
    this.formGroup.controls['patientid'].setValue(this.data?.patientid);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this.formGroup.controls['description'].setValue(this.data?.description);
    this.formGroup.controls['patientCsUniqId'].setValue(this.data?.patientCsUniqId);
    this.formGroup.controls['fileDate'].setValue(this.selectedFileDate);
    this.formGroup.controls['fileDate'].setValue(this.selectedFileDate);
    this.formGroup.controls['age'].setValue(this.data?.age);
    this.formGroup.controls['sex'].setValue(this.data?.sex);
    this.formGroup.controls['address'].setValue(this.data?.address);
    this.formGroup.controls['district'].setValue(this.data?.district);
    this.formGroup.controls['state'].setValue(this.data?.state);
    this.formGroup.controls['height'].setValue(this.data?.height);
    this.formGroup.controls['weight'].setValue(this.data?.weight);
    this.formGroup.controls['patientAddictedTo'].setValue(this.data?.patientAddictedTo);
    this.formGroup.controls['allergicTo'].setValue(this.data?.allergicTo);
    this.formGroup.controls['service'].setValue(this.data?.service);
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

  dobChange($event) {
    this.selectedDob = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['dob'].setValue($event);
      setTimeout(() => {
        this.calculateAge();
      });
    }
  }
  calculateAge() {
    var age = this.fieldHelperService.calculateAge(this.formGroup?.controls?.dob?.value);
    this.formGroup.controls['age'].setValue(age);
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
