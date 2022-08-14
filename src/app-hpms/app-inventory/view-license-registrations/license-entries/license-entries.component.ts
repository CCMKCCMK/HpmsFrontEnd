import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { HospitalLicense } from '../models/hospital-license.model';
import { LicenseRegistrationService } from '../services/license-registration.service';

@Component({
  selector: 'hpms-license-entries',
  templateUrl: './license-entries.component.html',
  styleUrls: ['./license-entries.component.scss'],
  providers: [LicenseRegistrationService]
})
export class LicenseEntriesComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: HospitalLicense = <HospitalLicense>{};
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  renewalDate: any;
  isRenewed: any;
  fileData: any;
  urlData: any;
  private fileName: string;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private licenseRegistrationService: LicenseRegistrationService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private snackBarService: SnackBarService,
    private fieldHelperServiced: FieldHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.licenseHome);
  }

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['licensename'].setValue(this.data.licensename ? this.data.licensename : '');
    this.formGroup.controls['issuingauthority'].setValue(this.data.issuingauthority ? this.data.issuingauthority : '');
    this.formGroup.controls['remainderdays'].setValue(this.data.remainderdays ? this.data.remainderdays : '');
    this.formGroup.controls['scanimagepath'].setValue(this.data.scanimagepath ? this.data.scanimagepath : '');
    this.renewalDate = this.data.renewaldate ? new Date(this.data.renewaldate) : new Date();
    this.renewalDate = this.fieldHelperServiced.formatDateValue(this.renewalDate);
    this.formGroup.controls['renewaldate'].setValue(this.renewalDate);
    this.formGroup.controls['isrenewed'].setValue(this.data.isrenewed ? this.data.isrenewed : '');
    this.urlData = this.data.urlData && this.data.urlData !== null ? this.data.urlData : '';
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getLicenseRegistrationForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: HospitalLicense) {
    if (this.data && this.data.hpmlid > 0) {
      data.hpmlid = this.data.hpmlid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    data.urlData = this.urlData;
    data.fileName = this.fileName;
    this.licenseRegistrationService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  renewalDateChange($event) {
    this.renewalDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['renewaldate'].setValue($event);
    }
  }
  private loadDefaults() {
    if (this.data && this.data.hpmlid > 0) {
      this.editDataForm();
    }
  }
  chooseFile(files) {
    if (files.length === 0) {
      return;
    }

    const mimeType = files[0]?.type;
    this.fileName = files[0]?.name;
    const supportedFileTypes = ['image', 'pdf'];
    const hasSupportedFile = supportedFileTypes.find(x => mimeType.indexOf(x) > -1);
    if (!hasSupportedFile) {
      this.snackBarService.errorNotification('License', 'Only images & pdfs are supported.');
      return;
    }

    const reader = new FileReader();
    this.fileData = files;
    reader.readAsDataURL(files[0]);
    reader.onload = _event => {
      this.urlData = reader.result;
    };
  }
}
