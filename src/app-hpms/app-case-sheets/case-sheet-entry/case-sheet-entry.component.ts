import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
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
  formGroup: FormGroup;
  data: PatientCaseSheet = <PatientCaseSheet>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  fileData: any;
  urlData: any;
  useCameraUpload: boolean = true;
  private cameraCapturedImages: any = [];
  private fileName = '';
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientCaseSheetService: PatientCaseSheetService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private snackBarService: SnackBarService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.caseSheets);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['name'].setValue(this.data.name ? this.data.name : '');
    this.formGroup.controls['csid'].setValue(this.data.csid ? this.data.csid : '');
    this.formGroup.controls['patientid'].setValue(this.data.patientid ? this.data.patientid : '');
    this.formGroup.controls['contact'].setValue(this.data.contact ? this.data.contact : '');
    this.formGroup.controls['description'].setValue(this.data.contact ? this.data.description : '');
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientCaseSheetForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: PatientCaseSheet) {
    if (this.data && this.data.csid > 0) {
      data.csid = this.data.csid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    if (this.useCameraUpload) {
      data.urlData = null;
      data.capturedImages = this.cameraCapturedImages;
      data.fileName = data.name + '.png';
    } else {
      data.urlData = this.urlData;
      data.capturedImages = null;
      data.fileName = this.fileName;
    }
    this.patientCaseSheetService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data && this.data.csid > 0) {
      this.editDataForm();
    }
  }
  chooseFile(files) {
    if (files.length === 0) {
      return;
    }
    const mimeType = files[0].type;
    this.fileName = files[0]?.name;
    const supportedFileTypes = ['image', 'pdf'];
    const hasSupportedFile = supportedFileTypes.find(x => mimeType.indexOf(x) > -1);
    if (!hasSupportedFile) {
      this.snackBarService.errorNotification('Case Sheet', 'Only images & pdfs are supported.');
      return;
    }
    const reader = new FileReader();
    this.fileData = files;
    reader.readAsDataURL(files[0]);
    reader.onload = _event => {
      this.urlData = reader.result;
    };
  }
  capturedItems($event) {
    this.cameraCapturedImages = $event;
    this.useCameraUpload = false;
  }
}
