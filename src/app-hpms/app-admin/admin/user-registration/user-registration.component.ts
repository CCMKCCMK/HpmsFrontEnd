import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DoctorRegistration } from './DoctorRegistration';
import { Role } from '../role/Role';
import { AdminService } from 'app-hpms/app-admin/services/admin.service';
import { AdminDashboardService } from 'app-hpms/app-admin/services/admin-dashboard.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';

@Component({
  selector: 'hpms-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss'],
  providers: [AdminService]
})
export class UserRegistrationComponent implements OnInit {
  formGroup: FormGroup;
  selectedRoleValue: number;
  selectedDob = '';
  allRoles: Role[] = [];

  data: DoctorRegistration = <DoctorRegistration>{};
  @Input() set dataSource(value: DoctorRegistration) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private formBuilder: FormBuilder,
    private adminService: AdminService,
    private adminDashboardService: AdminDashboardService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.adminHome);
  }

  ngOnInit() {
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
    this.formGroup.controls['firstName'].setValue(this.data.firstName ? this.data.firstName : '');
    this.formGroup.controls['lastName'].setValue(this.data.lastName ? this.data.lastName : '');
    this.formGroup.controls['email'].setValue(this.data.email ? this.data.email : '');
    this.formGroup.controls['gender'].setValue(this.data.gender ? this.data.gender : '1');
    this.formGroup.controls['phone'].setValue(this.data.phone ? this.data.phone : '');
    this.selectedRoleValue = this.data.roleId || -1;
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
    this.adminService.saveUser(doctorRegistration).subscribe(() => this.closeEdit.emit(true));
  }
  dobChange($event) {
    if (this.formGroup?.controls) {
      this.formGroup.controls['dateOfBirth'].setValue($event);
    }
  }
  private validateDropDown(): boolean {
    if (this.formGroup.controls['roleId'].value === '-1') {
      this.formGroup.controls['roleId'].setErrors({ incorrect: true });
      return false;
    }
    return true;
  }
}
