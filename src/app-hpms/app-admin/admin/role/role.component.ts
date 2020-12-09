// import { Component, OnInit, Inject } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// import { Role } from './Role';
// import { AdminService } from 'app-hpms/app-admin/services/admin.service';

// @Component({
//   selector: 'hpms-role',
//   templateUrl: './role.component.html',
//   styleUrls: ['./role.component.scss'],
//   providers: [AdminService]
// })
// export class RoleComponent implements OnInit {
//   formGroup: FormGroup;
//   editRole: Role = <Role>{};
//   constructor(
//     public dialogRef: MatDialogRef<RoleComponent>,
//     private formBuilder: FormBuilder,
//     private adminService: AdminService,
//     @Inject(MAT_DIALOG_DATA) public data: Role
//   ) {
//     this.editRole = data;
//   }

//   onCancelClick(isSave: boolean): void {
//     this.dialogRef.close(isSave);
//   }

//   ngOnInit() {
//     this.createForm();
//     if (this.editRole !== undefined && this.editRole.isEdit) {
//       this.editRoleForm();
//     }
//   }
//   editRoleForm() {
//     this.formGroup.setValue({
//       roleName: this.editRole.roleName !== undefined && this.editRole.roleName !== null ? this.editRole.roleName : ''
//     });
//   }
//   createForm() {
//     this.formGroup = this.formBuilder.group({
//       roleName: ['', [Validators.required]]
//     });
//   }
//   getErrorMessage() {
//     return 'Field is required';
//   }
//   onSubmit(role: Role) {
//     if (this.editRole !== undefined && this.editRole.isEdit) {
//       role.isEdit = this.editRole.isEdit;
//       role.roleId = this.editRole.roleId;
//     }
//     if (!this.formGroup.valid) {
//       return;
//     }
//     this.adminService.saveRole(role).subscribe(() => {
//       this.onCancelClick(true);
//     });
//   }
// }
