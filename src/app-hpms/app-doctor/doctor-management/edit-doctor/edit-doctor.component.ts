import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DoctorManagementService } from '../services/doctor-management.service';
import { DoctorsMaster } from 'app-hpms/app-doctor/model/doctors-master.model';
@Component({
  selector: 'hpms-edit-doctor',
  templateUrl: './edit-doctor.component.html',
  styleUrls: ['./edit-doctor.component.scss'],
  providers: [DoctorManagementService]
})
export class EditDoctorComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: DoctorsMaster = <DoctorsMaster>{};
  isActive: boolean;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(private hpmsFormBuilderService: HpmsFormBuilderService, private doctorManagementService: DoctorManagementService) {}

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.isActive = this.data?.isactive;
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['qualification'].setValue(this.data?.qualification);
    this.formGroup.controls['specilization'].setValue(this.data?.specilization);
    this.formGroup.controls['regno'].setValue(this.data?.regno);
    this.formGroup.controls['fee'].setValue(this.data?.fee);
    this.formGroup.controls['loginEmailId'].setValue(this.data?.loginEmailId);
    this.formGroup.controls['contact'].setValue(this.data?.contact);
    this.formGroup.controls['isactive'].setValue(this.data?.isactive);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDoctorForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: DoctorsMaster) {
    data.docid = this.data?.docid || 0;
    if (!this.formGroup.valid) {
      return;
    }
    data.isactive = this.isActive;
    this.doctorManagementService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.docid > 0) {
      this.editDataForm();
    }
  }
}
