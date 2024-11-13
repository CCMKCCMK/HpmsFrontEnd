import { Observable, of } from 'rxjs';
import { HelperService } from '@shared/services/helper.service';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { map, catchError, concatMap, tap, filter } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { UserLogin } from 'app-hpms/app-accounts/model/user-login';
import { LoginResponse } from 'app-hpms/app-accounts/model/LoginResponse';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { environment } from '@environments/environment';
import { HttpStatusCodes, StorageKey } from 'app-hpms/constants/App.Enums';
import { UserSettingsPreloaderService } from '@shared/services/user-settings-pre-loader.service';

@Injectable()
export class LoginService {
  inValidAttemptCount = 1;
  alreadyLocked = false;
  constructor(
    private helperService: HelperService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private userSettingsPreloaderService: UserSettingsPreloaderService
  ) {}
  checkPassword(control) {
    const enteredPassword = control.value;
    const passwordCheck = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})/;
    return !passwordCheck.test(enteredPassword) && enteredPassword
      ? {
          requirements: true
        }
      : null;
  }

  checkInUseEmail(control) {
    // mimic http database access
    const db = ['hpmsadmin@hpms.com'];
    return new Observable(observer => {
      setTimeout(() => {
        const result =
          db.indexOf(control.value) !== -1
            ? {
                alreadyInUse: true
              }
            : null;
        observer.next(result);
        observer.complete();
      }, 4000);
    });
  }

  authenticate(userLogin: UserLogin) {
    userLogin.username = userLogin.username.trim();
    userLogin.password = userLogin.password.trim();
    if (this.alreadyLocked) {
      this.showLockedMessage();
      return of({});
    }
    let userRole = '';
    let isRootUser = false;
    let loginError = false;
    if (this.inValidAttemptCount === environment.lockUserOnNNumberOfAttempt) {
      this.alreadyLocked = true;
      this.showLockedMessage();
      return this.baseService.get(ApiUrl.lock + userLogin.username);
    }
    return this.baseService
      .post(ApiUrl.login, userLogin)
      .pipe(
        tap(res => {
          const responseData = res as LoginResponse;
          isRootUser = responseData?.isRootUser;
          userRole = responseData?.role;
          this.helperService.setLocalStorage(StorageKey.LoginUserEmailId, userLogin?.username);
          this.setLoginData(responseData);
        }),
        concatMap(() => {
          let url = ApiUrl.Permission.MenuPermisssion.userMenus.replace('{isRootUser}', isRootUser.toString());
          url = url.replace('{loginUserName}', userLogin.username).replace('{role}', userRole);
          return this.baseService.get(url);
        }),
        tap(menus => {
          this.helperService.setLocalStorage(StorageKey.UserMenu, JSON.stringify(menus));
        }),
        concatMap(() => this.userSettingsPreloaderService.preLoadUserSettings()),
        catchError(err => {
          loginError = true;
          if (err?.error?.code === HttpStatusCodes.InvalidPassword) {
            this.inValidAttemptCount++;
          }
          const errorMessage = this.helperService.catchHttpError(err, '');
          this.userSettingsPreloaderService.clrearUserSession();
          return errorMessage;
        })
      )
      .subscribe();
  }
  unLock(userLogin: UserLogin) {
    return this.baseService.get(ApiUrl.unlock + userLogin.username).pipe(
      map(() => {
        this.inValidAttemptCount = 0;
        this.alreadyLocked = false;
      })
    );
  }

  private setLoginData(responseData: LoginResponse) {
    this.helperService.setAccessToken(responseData?.token);
    this.helperService.userName = responseData?.userName;
    this.helperService.appGeneralSettings = responseData?.generalSettings;
    this.helperService.userMenus = responseData?.menus;
    this.helperService.setLocalStorage(StorageKey.UserRole, responseData?.role);
    this.helperService.setLocalStorage(StorageKey.UserName, responseData?.userName);
    this.helperService.setLocalStorage(StorageKey.IsRootUser, responseData?.isRootUser);
  }
  private showLockedMessage() {
    this.snackBarService.errorNotificationUniversel(
      { key: 'accounts.login.errHead1' },
      { key: 'accounts.login.errMessage1', params: { numberOfAttempt: environment.lockUserOnNNumberOfAttempt } }
    );
  }
}
