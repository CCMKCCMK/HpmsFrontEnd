import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { CameraActions } from '@shared/custom-controls/camera-file-upload/model/camera-actions';
import { CameraManagerService } from '@shared/custom-controls/camera-file-upload/service/camera-manager.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { PatientCaseSheetConstant } from '../constants/patient-case-sheet.constant';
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
  fileData: any;
  urlData: any;
  private _useCameraUpload: boolean = false;

  private cameraCapturedImages: any = [];
  private fileName = '';
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private patientCaseSheetService: PatientCaseSheetService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private snackBarService: SnackBarService,
    private fieldHelperService: FieldHelperService,
    private cameraManagerService: CameraManagerService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.caseSheets);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  onCameraUploadChange($event) {
    if (!$event?.target?.checked) {
      this.cameraManagerService.invoke(CameraActions.Stop);
      setTimeout(() => {
        this._useCameraUpload = false;
      }, 200);
      return;
    }
    this._useCameraUpload = true;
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
    if (this._useCameraUpload) {
      if (this.cameraCapturedImages?.length === 0) {
        this.snackBarService.errorNotification('', PatientCaseSheetConstant.message.error.noCaseSheetsFound);
        return;
      }
    } else {
      if (!this.urlData || this.fileName) {
        this.snackBarService.errorNotification('', PatientCaseSheetConstant.message.error.noCaseSheetsFound);
        return;
      }
    }
    this.patientCaseSheetService.save(data).subscribe(() => this.closeEdit.emit(false));
  }
  get useCameraUpload() {
    return this._useCameraUpload;
  }
  get caseSheetId() {
    return this.data?.csid;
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
    this._useCameraUpload = false;
  }
}
