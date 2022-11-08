import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { filter } from 'rxjs/operators';
import { ChangePassword } from './model/change-password.model';
import { ChangePasswordService } from './services/change-password.service';

@Component({
  selector: 'hpms-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {
  _opened = false;
  formGroup: UntypedFormGroup;
  constructor(
    private changePasswordService: ChangePasswordService,
    private snackBarService: SnackBarService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private helperService: HelperService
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
    if (changePassword?.password === changePassword?.newPassword) {
      this.snackBarService.errorNotificationUniversel(
        { key: 'accounts.changePassword.lblTitle' },
        { key: 'accounts.changePassword.errMessage1' }
      );
      return;
    }
    if (changePassword?.newPassword !== changePassword?.confirmPassword) {
      this.snackBarService.errorNotificationUniversel(
        { key: 'accounts.changePassword.lblTitle' },
        { key: 'accounts.changePassword.errMessage2' }
      );
      return;
    }
    changePassword['loginEmailId'] = this.changePasswordService?.loginUserEmailId;
    this.changePasswordService.changePassword(changePassword).subscribe(() => {
      this.close();
      this.helperService.clearLocalStorage();
      this.helperService.redirectToURL(GlobalConstant.loginRoute);
    });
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
