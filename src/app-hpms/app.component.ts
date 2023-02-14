import { Component, OnInit } from '@angular/core';
import { HpmsHubAdapter } from '@shared/hpms-hub-adapter/hpms-hub-adapter';
import { ChatService } from '@shared/services/chat.service';
import { HelperService } from '@shared/services/helper.service';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { ChatAdapter } from 'ng-chat';
import { GlobalConstant } from './constants/App.Constants';
import { StorageKey } from './constants/App.Enums';
import { LanguageService } from '../shared/services/language.service';
import { ConfigService } from '@shared/services/config-service';
import { AppSettingsService } from './services/app-settings.service';

@Component({
  selector: 'hpms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'HpmsFrontEnd';
  chatEnabled = false;
  public adapter: ChatAdapter;
  constructor(
    private helperService: HelperService,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private appSettingsService: AppSettingsService,
    private chatService: ChatService,

    private configService: ConfigService,
    private languageService: LanguageService
  ) {
    this.languageService.configApplicationLanguage();
  }
  ngOnInit() {
    this.chatService.isChatEnabled().subscribe(isChatEnabled => {
      this.chatWindowSettings(isChatEnabled);
    });
    if (this.hasActiveToken) {
      this.configService.initCustomConfig();
      setTimeout(() => {
        this.appSettingsService.initApplicationSettings().subscribe();
        this.helperService.enableChatWindow();
      }, 1000);
      return;
    }
    if (!this.hasActiveToken) {
      this.helperService.clearLocalStorage();
      this.helperService.redirectToURL(GlobalConstant.loginRoute);
      this.instantNotificationSignalRService.stop();
    }
  }

  get userId() {
    return this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
  }

  get hasActiveToken() {
    return this.helperService.hasActiveToken();
  }

  chatWindowSettings(isChatEnabled) {
    if (isChatEnabled) {
      this.adapter = new HpmsHubAdapter(this.chatService);
      this.chatEnabled = true;
    } else {
      this.adapter = undefined;
      this.chatEnabled = false;
    }
  }
}
