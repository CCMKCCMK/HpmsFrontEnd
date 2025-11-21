import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { Extension } from '@shared/extensions/extension';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { PatientRegistrationService } from 'app-hpms/app-in-patient-management/patient-management/patient-registration/services/patient-registration.service';
import { PatientDropdown } from 'app-hpms/commons/model/patient-drop-down.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DropDownSettingsService } from 'app-hpms/services/dropdown-settings.service';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { forkJoin } from 'rxjs';
import { PatientCaseSheet } from '../models/patient-case-sheet.model';
import { PatientCaseSheetService } from '../services/patient-case-sheet.service';
import { Disease } from 'app-hpms/app-admin/view-disease/disease/Disease';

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
  selectedDistrict: string;
  selectedState: string;
  selectedPatientValue: string;
  genderList: string[] = [];
  allDiagnostics: Disease[] = [];
  districts: string[] = [];
  states: string[] = [];
  allPatients: PatientDropdown[] = [];
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientCaseSheetService: PatientCaseSheetService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private adminDashboardService: AdminDashboardService,
    private dateFieldHelperService: DateFieldHelperService,
    private drowpdownSettingsService: DropDownSettingsService,
    private patientRegistrationService: PatientRegistrationService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.caseSheets);
  }

  ngOnInit() {
    this.genderList = this.patientCaseSheetService.genders;
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedGender = this.data?.sex;
    const selectedDob = this.data?.dob;
    this.selectedDistrict = this.data?.district;
    this.selectedState = this.data?.state;
    this.selectedDisorder = this.data?.patientAddictedTo;
    this.selectedPatientValue = this.data?.patientid;
    this.selectedDob = this.dateFieldHelperService.formatDateValue(selectedDob);
    this.selectedFileDate = this.dateFieldHelperService.formatDateValue(this.data?.fileDate);
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['csid'].setValue(this.data?.csid);
    this.formGroup.controls['patientid'].setValue(this.selectedPatientValue);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this.formGroup.controls['description'].setValue(this.data?.description);
    this.formGroup.controls['patientCsUniqId'].setValue(this.data?.patientCsUniqId);
    this.formGroup.controls['dob'].setValue(this.selectedDob);
    this.formGroup.controls['fileDate'].setValue(this.selectedFileDate);
    this.formGroup.controls['age'].setValue(this.data?.age);
    this.formGroup.controls['sex'].setValue(this.data?.sex);
    this.formGroup.controls['address'].setValue(this.data?.address);
    this.formGroup.controls['district'].setValue(this.selectedDistrict);
    this.formGroup.controls['state'].setValue(this.selectedState);
    this.formGroup.controls['height'].setValue(this.data?.height);
    this.formGroup.controls['weight'].setValue(this.data?.weight);
    this.formGroup.controls['patientAddictedTo'].setValue(this.selectedDisorder);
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
    const dobValue = this.formGroup?.controls?.dob?.value;
    if (dobValue) {
      var age = this.dateFieldHelperService.calculateAge(dobValue);
      this.formGroup.controls['age'].setValue(age);
    }
  }
  OnSelectedDiseaseChange($event: Disease) {
    if ($event) {
      this.formGroup.controls['patientAddictedTo'].setValue($event?.diseaseId);
    }
  }

  OnSelectedPatientChange($event: PatientDropdown) {
    if ($event) {
      this.formGroup.controls['patientid'].setValue($event.value);
      this.formGroup.controls['name'].setValue($event.text);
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
    forkJoin([
      this.drowpdownSettingsService.loadSettings(),
      this.adminDashboardService.getDiseases(),
      this.patientRegistrationService.getPatientList()
    ]).subscribe(responseData => {
      this.districts = responseData[0]?.districts;
      this.states = responseData[0].states;
      const diseaseNames = responseData[1];
      this.allDiagnostics = diseaseNames;
      this.allPatients = Extension.isValidObject(responseData[2]) ? responseData[2] : undefined;
    });
    if (this.data && this.data.csid > 0) {
      this.editDataForm();
    }
  }
}
