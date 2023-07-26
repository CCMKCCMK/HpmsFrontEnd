import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HpmsHubAdapter } from '@shared/hpms-hub-adapter/hpms-hub-adapter';
import { ChatService } from '@shared/services/chat.service';
import { HelperService } from '@shared/services/helper.service';
import { ChatAdapter } from 'ng-chat';
import { StorageKey } from './constants/App.Enums';
import { LanguageService } from '../shared/services/language.service';
import { UserSettingsPreloaderService } from '@shared/services/user-settings-pre-loader.service';
import { concatMap } from 'rxjs/operators';

@Component({
  selector: 'hpms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit {
  chatEnabled = false;
  public adapter: ChatAdapter;
  constructor(
    private helperService: HelperService,
    private chatService: ChatService,
    private languageService: LanguageService,
    private userSettingsPreloaderService: UserSettingsPreloaderService
  ) {
    this.languageService.configApplicationLanguage();
  }
  ngOnInit() {
    this.userSettingsPreloaderService
      .init()
      .pipe(concatMap(() => this.chatService.isChatEnabled()))
      .subscribe(isChatEnabled => {
        this.chatWindowSettings(isChatEnabled);
      });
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
