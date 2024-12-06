import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
import { InstantNotificationSignalRService } from './instant-notification-signalR-service';
import { delay, concatMap, tap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HelperService } from './helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { ChatService } from './chat.service';
@Injectable({ providedIn: 'root' })
export class UserSettingsPreloaderService {
  constructor(
    private router: Router,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private screenPermissionValidatorService: ScreenPermissionValidatorService,
    private helperService: HelperService,
    private chatService: ChatService
  ) {}
  preLoadUserSettings() {
    return this.screenPermissionValidatorService.initOnLoad().pipe(
      concatMap(() => this.instantNotificationSignalRService.initialize()),
      concatMap(() => this.chatService.initChatAdapter()),
      tap(() => {
        let redirectUrl = this.router?.url;
        if (this.helperService.hasActiveToken() && (redirectUrl?.length <= 3 || redirectUrl.indexOf('login') > -1)) {
          redirectUrl = GlobalConstant.hpmsDahboardHome;
        }
        this.helperService.redirectToURL(redirectUrl);
      })
    );
  }

  clrearUserSession() {
    this.helperService.clearLocalStorage();
    this.instantNotificationSignalRService.stop();
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }
}
