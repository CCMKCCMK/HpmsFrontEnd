import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
import { InstantNotificationSignalRService } from './instant-notification-signalR-service';
import { delay, concatMap, tap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HelperService } from './helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { of } from 'rxjs';
import { Router } from '@angular/router';
@Injectable({ providedIn: 'root' })
export class UserSettingsPreloaderService {
  constructor(
    private router: Router,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private screenPermissionValidatorService: ScreenPermissionValidatorService,
    private appSettingsService: AppSettingsService,
    private helperService: HelperService
  ) {}
  init() {
    if (this.helperService.hasActiveToken()) {
      return this.preLoadUserSettings();
    }
    this.clrearUserSession();
    return of();
  }
  preLoadUserSettings() {
    return this.screenPermissionValidatorService.initOnLoad().pipe(
      delay(500),
      concatMap(() => this.appSettingsService.initApplicationSettings()),
      concatMap(() => this.instantNotificationSignalRService.initialize()),
      tap(() => {
        let redirectUrl = this.router?.url;
        if (this.helperService.hasActiveToken() && (redirectUrl?.length <= 3 || redirectUrl.indexOf('login') > -1)) {
          redirectUrl = GlobalConstant.hpmsDahboardHome;
        }
        this.helperService.enableChatWindow();
        this.helperService.redirectToURL(redirectUrl);
      })
    );
  }

  clrearUserSession() {
    if (this.router?.url?.indexOf('login') > -1) {
      return;
    }
    this.helperService.clearLocalStorage();
    this.instantNotificationSignalRService.stop();
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }
}
