import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { CameraActions } from '@shared/custom-controls/camera-file-upload/model/camera-actions';
import { CameraManagerService } from '@shared/custom-controls/camera-file-upload/service/camera-manager.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientCaseSheetConstant } from '../constants/patient-case-sheet.constant';
import { PatientCaseSheetDetails } from '../models/patient-case-sheet-details.model';
import { PatientCaseSheetDetailsService } from './service/patient-case-sheet-details.service';

@Component({
  selector: 'hpms-case-sheet-details',
  templateUrl: './case-sheet-details.component.html',
  styleUrls: ['./case-sheet-details.component.scss'],
  providers: [PatientCaseSheetDetailsService]
})
export class CaseSheetDetailsComponent {
  @Input() set caseSheetId(value: number) {
    this._caseSheetId = value;
    if (this._caseSheetId && this._caseSheetId > 0) {
      this.cameraManagerService.resetCamera();
      this.createForm();
    }
  }
  selectedUploadDate: any;
  // selectedDocumentDate: any;
  fileData: any;
  urlData: any;
  data: PatientCaseSheetDetails = <PatientCaseSheetDetails>{};
  formGroup: UntypedFormGroup;
  private _useCameraUpload: boolean = false;
  private _caseSheetId: number;
  private cameraCapturedImages: any = [];
  private fileName = '';
  private imageFiles = ['jpg', 'jpeg', 'png'];
  private supportedFileTypes = ['jpg', 'jpeg', 'png', 'pdf', 'zip', 'rar'];
  constructor(
    private patientCaseSheetDetailsService: PatientCaseSheetDetailsService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private snackBarService: SnackBarService,
    private cameraManagerService: CameraManagerService
  ) {}

  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getPatientCaseSheetDetailsForm();
  }

  onSubmit(data: PatientCaseSheetDetails) {
    if (!this.formGroup.valid || !this.data) {
      return;
    }
    if (this._caseSheetId > 0) {
      data.csid = this._caseSheetId;
    }
    if (this.useCameraUpload) {
      if (this.cameraCapturedImages?.length === 0) {
        this.snackBarService.errorNotification('', PatientCaseSheetConstant.message.error.noCaseSheetsFound);
        return;
      }

      data.urlData = null;
      data.capturedImages = this.cameraCapturedImages;
      data.fileName = data.name + '.png';
    } else {
      if (!this.urlData || !this.fileName) {
        this.snackBarService.errorNotification('', PatientCaseSheetConstant.message.error.noCaseSheetsFound);
        return;
      }
      data['leafDate'] = new Date().toDateString();
      data.urlData = this.urlData;
      data.capturedImages = null;
      data.fileName = this.fileName;
    }
    this.patientCaseSheetDetailsService.save(data).subscribe(() => {
      this._caseSheetId = this._caseSheetId;
      this.formGroup.reset(this.formGroup.value);
    });
  }
  // documentDateChange($event) {
  //   this.selectedDocumentDate = $event;
  //   if (this.formGroup?.controls) {
  //     this.formGroup.controls['leafDate'].setValue($event);
  //   }
  // }

  uploadDateChange($event) {
    this.selectedUploadDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['uploadDate'].setValue($event);
    }
  }
  get useCameraUpload() {
    return this._useCameraUpload;
  }
  get caseSheetId() {
    return this._caseSheetId;
  }
  get enableSave(): boolean {
    return Boolean(this.formGroup?.valid) === true;
  }
  onCameraUploadChange($event) {
    if (!$event?.target?.checked) {
      this.cameraManagerService.resetCamera();
      setTimeout(() => {
        this._useCameraUpload = false;
      }, 800);
      return;
    }
    setTimeout(() => {
      this._useCameraUpload = true;
    }, 800);
  }

  chooseFile(files) {
    if (files.length === 0) {
      return;
    }
    //  const mimeType = files[0].type;
    this.fileName = files[0]?.name;
    const hasSupportedFile = this.supportedFileTypes.find(x => this.fileName.indexOf(x) > -1);
    if (!hasSupportedFile) {
      this.snackBarService.errorNotification('Case Sheet', 'Only image, pdf,zip & rar are supported.');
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
  }
  get isImage(): boolean {
    const isImage = this.imageFiles.some(x => this.fileName.indexOf(x) > -1);
    return isImage;
  }
}
