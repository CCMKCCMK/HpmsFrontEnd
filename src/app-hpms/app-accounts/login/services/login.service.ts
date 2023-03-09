import { Observable, of } from 'rxjs';
import { HelperService } from '@shared/services/helper.service';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { map, catchError, concatMap, tap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { UserLogin } from 'app-hpms/app-accounts/model/user-login';
import { LoginResponse } from 'app-hpms/app-accounts/model/LoginResponse';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { MenuService } from 'app-hpms/services/menu.service';
import { environment } from '@environments/environment';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
import { delay } from 'rxjs/internal/operators/delay';

@Injectable()
export class LoginService {
  inValidAttemptCount = 1;
  alreadyLocked = false;
  constructor(
    private helperService: HelperService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private menuService: MenuService,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private screenPermissionValidatorService: ScreenPermissionValidatorService,
    private appSettingsService: AppSettingsService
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
    this.menuService.menus = [];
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
        map(menus => {
          this.helperService.setLocalStorage(StorageKey.UserMenu, JSON.stringify(menus));
          setTimeout(() => {
            if (this.menuService.defaultRoute === GlobalConstant.loginRoute) {
              this.helperService.disableChatWindow();
            } else {
              this.helperService.enableChatWindow();
            }
          }, 500);
        }),
        concatMap(() => this.screenPermissionValidatorService.initOnLoad()),
        delay(500),
        concatMap(() => this.appSettingsService.initApplicationSettings()),
        concatMap(() => this.instantNotificationSignalRService.initialize()),
        catchError(err => {
          loginError = true;
          if (err?.status !== 0) {
            this.inValidAttemptCount++;
          }
          this.helperService.disableChatWindow();
          return this.helperService.catchHttpError(err, '');
        })
      )
      .subscribe(() => {
        if (!loginError) {
          this.helperService.redirectToURL(GlobalConstant.hpmsDahboardHome);
        }
      });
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
    this.menuService.menus = responseData?.menus;
    this.helperService.setAccessToken(responseData?.token);
    this.helperService.userName = responseData?.userName;
    this.helperService.appGeneralSettings = responseData?.generalSettings;
    this.helperService.setLocalStorage(StorageKey.UserMenu, responseData?.menus);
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
