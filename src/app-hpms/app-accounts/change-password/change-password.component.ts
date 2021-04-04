import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { filter } from 'rxjs/operators';
import { ChangePassword } from './model/change-password.model';
import { ChangePasswordService } from './services/change-password.service';

@Component({
  selector: 'hpms-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
  providers: [ChangePasswordService]
})
export class ChangePasswordComponent implements OnInit {
  _opened = false;
  formGroup: FormGroup;
  constructor(
    private changePasswordService: ChangePasswordService,
    private snackBarService: SnackBarService,
    private hpmsFormBuilderService: HpmsFormBuilderService
  ) {}

  ngOnInit(): void {
    this.openPasswordModal();
    this.formGroup = this.hpmsFormBuilderService.getChangePasswordForm();
  }
  get opened() {
    return this._opened;
  }
  onSubmit(changePassword: ChangePassword) {
    if (!this.formGroup.valid) {
      return;
    }
    if (changePassword?.currentPassword.toLowerCase() === changePassword?.newPassword.toLowerCase()) {
      this.snackBarService.errorNotification('Change Password', 'New password could not same as current password');
      return;
    }
    if (changePassword?.newPassword.toLowerCase() !== changePassword?.confirmPassword.toLowerCase()) {
      this.snackBarService.errorNotification('Change Password', 'Confirm password must me same as new password');
      return;
    }
    changePassword['loginId'] = this.changePasswordService?.loginId;
    this.changePasswordService.changePassword(changePassword).subscribe(() => this.close());
  }
  close() {
    this._opened = false;
    this.changePasswordService.displayChangePassword(false);
  }
  private openPasswordModal() {
    this.changePasswordService
      .showChangePassword$()
      .pipe(filter(value => value))
      .subscribe(value => (this._opened = value));
  }
}
