import { Component, OnInit } from '@angular/core';
import { HospitalManagementService } from './service/hospital-management.service';
import { UntypedFormGroup } from '@angular/forms';
import { HospitalMaster } from './model/hospital-master.model';
import { HpmsFormBuilderService } from 'reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { SnackBarService } from '@shared/services/snack.bar.service';

@Component({
  selector: 'hpms-hospital-management',
  templateUrl: './hospital-management.component.html',
  styleUrls: ['./hospital-management.component.scss'],
  providers: [HospitalManagementService]
})
export class HospitalManagementComponent implements OnInit {
  formGroup: UntypedFormGroup;
  editData: HospitalMaster = <HospitalMaster>{};
  isoCertified = false;
  isActive = true;
  public imagePath;
  imgURL: any;
  public message: string;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private hospitalManagementService: HospitalManagementService,
    private snackBarService: SnackBarService
  ) {}

  ngOnInit() {
    this.loadDefaults();
  }
  editDataForm() {
    this.isoCertified = this.editData.isoCertified ? this.editData.isoCertified : false;
    this.isActive = this.editData.isActive ? this.editData.isActive : false;
    this.imgURL = this.editData.imageUrl && this.editData.imageUrl !== null ? this.editData.imageUrl : '';
    this.formGroup.controls['hospitalName'].setValue(this.editData.hospitalName ? this.editData.hospitalName : '');
    this.formGroup.controls['managedBy'].setValue(this.editData.managedBy ? this.editData.managedBy : '');
    this.formGroup.controls['hospitalAddress'].setValue(this.editData.hospitalAddress ? this.editData.hospitalAddress : '');
    this.formGroup.controls['contact'].setValue(this.editData.contact ? this.editData.contact : '');
    this.formGroup.controls['emailId'].setValue(this.editData.emailId ? this.editData.emailId : '');
    this.formGroup.controls['quote1'].setValue(this.editData.quote1 ? this.editData.quote1 : '');
    this.formGroup.controls['quote2'].setValue(this.editData.quote2 ? this.editData.quote2 : '');
    this.formGroup.controls['isActive'].setValue(this.editData.isActive ? this.editData.isActive : '');
    this.formGroup.controls['certification'].setValue(this.editData.certification ? this.editData.certification : '');
    this.formGroup.controls['gST'].setValue(this.editData?.gst);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalRegistrationForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: HospitalMaster) {
    data.hospitalId = this.editData && this.editData.hospitalId > 0 ? this.editData.hospitalId : 0;
    data.imageUrl = this.imgURL;
    data.stateId = null;
    data.cityId = null;
    if (!this.formGroup.valid) {
      return;
    }
    if (!this.imgURL) {
      this.snackBarService.infoNotification('Logo', 'Please upload hospital logo');
      return;
    }
    this.hospitalManagementService.save(data).subscribe();
  }
  private loadDefaults() {
    this.createForm();
    this.hospitalManagementService.get(0).subscribe(res => {
      this.editData = res;
      if (this.editData && this.editData.hospitalId > 0) {
        this.editDataForm();
      }
    });
  }
  preview(files) {
    if (files.length === 0) {
      return;
    }

    const mimeType = files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      this.snackBarService.errorNotification('Logo', 'Only images are supported.');
      return;
    }

    const reader = new FileReader();
    this.imagePath = files;
    reader.readAsDataURL(files[0]);
    reader.onload = _event => {
      this.imgURL = reader.result;
    };
  }
}
