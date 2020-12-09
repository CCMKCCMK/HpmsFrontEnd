import { Component, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DoctorRegistration } from './DoctorRegistration';
import { Role } from '../role/Role';
import { AdminService } from 'app-hpms/app-admin/services/admin.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';

@Component({
  selector: 'hpms-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss'],
  providers: [AdminService]
})
export class UserRegistrationComponent implements OnInit {
  formGroup: FormGroup;
  dt = new Date();
  dobMinDate: string;
  dobMaxDate: string;
  selectedRoleValue: string;
  selectedDob = '';
  allRoles: Role[] = [];

  data: DoctorRegistration = <DoctorRegistration>{};
  @Input() set dataSource(value: DoctorRegistration) {
    this.data = value;
    this.ngOnInit();
  }
  constructor(private formBuilder: FormBuilder, private adminService: AdminService, private adminDashboardService: AdminDashboardService) {}

  ngOnInit() {
    this.dobMinDate = '01/01/1950';
    this.dobMaxDate = '01/01' + ( this.dt.getFullYear() - 23).toString();
    this.createForm();
    this.loadDropdowns();
  }
  loadDropdowns() {
    this.adminDashboardService.getRoles().subscribe(response => {
      this.allRoles = response;
      if (this.data && this.data.isEdit) {
        this.editUserRegistrationeForm();
      }
    });
  }
  editUserRegistrationeForm() {
    this.selectedRoleValue = this.data.roleId ? this.data.roleId.toString() : '';

    this.formGroup.controls['firstName'].setValue(this.data.firstName ? this.data.firstName : '');
    this.formGroup.controls['lastName'].setValue(this.data.lastName ? this.data.lastName : '');
    this.formGroup.controls['email'].setValue(this.data.email ? this.data.email : '');
    this.formGroup.controls['gender'].setValue(this.data.gender ? this.data.gender : '1');
    this.formGroup.controls['phone'].setValue(this.data.phone ? this.data.phone : '');
    this.formGroup.controls['roleId'].setValue(this.selectedRoleValue);
    this.formGroup.controls['isActive'].setValue(this.data.isActive ? this.data.isActive : '');
    this.selectedDob = this.data.dateOfBirth || '';
    this.formGroup.controls['dateOfBirth'].setValue(this.selectedDob);
    this.formGroup.controls['userPassword'].setValue(this.data.userPassword ? this.data.userPassword : '');
  }
  createForm() {
    this.formGroup = this.formBuilder.group({
      firstName: ['', [Validators.required]],
      lastName: [''],
      dateOfBirth: ['', [Validators.required]],
      email: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      stateId: [''],
      cityId: [''],
      roleId: ['', [Validators.required]],
      isActive: ['', [Validators.required]],
      userPassword: ['']
    });
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  selectedRole(event) {
    this.emitDropdownValues(event, 'roleId');
  }
  onSubmit(doctorRegistration: DoctorRegistration) {
    if (this.data && this.data.loginId > 0) {
      doctorRegistration.isEdit = this.data.isEdit;
      doctorRegistration.loginId = this.data.loginId;
    }
    doctorRegistration.stateId = null;
    doctorRegistration.cityId = null;
    if (!this.formGroup.valid || !this.validateDropDown()) {
      return;
    }
    this.adminService.saveUser(doctorRegistration).subscribe(() => {
      if (doctorRegistration.loginId === 0) {
        this.data = <DoctorRegistration>{};
        this.createForm();
      }
    });
  }
  private validateDropDown(): boolean {
    if (this.formGroup.controls['roleId'].value === '-1') {
      this.formGroup.controls['roleId'].setErrors({ incorrect: true });
      return false;
    }
    return true;
  }
  private emitDropdownValues(event, controlName) {
    if (!event.source.selected) {
      return;
    }
    const target = event.source.selected._element.nativeElement;
    const selectedData = {
      value: event.value,
      text: target.innerText.trim()
    };
    this.formGroup.controls[controlName].setValue(selectedData.value);
  }
}
