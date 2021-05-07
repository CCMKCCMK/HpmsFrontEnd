import { Component, OnInit } from '@angular/core';
import { HpmsChatAdapter } from '@shared/hpms-chat-adapter/hpms-chat-adapter';
import { ChatService } from '@shared/services/chat.service';
import { HelperService } from '@shared/services/helper.service';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { ChatAdapter } from 'ng-chat';
import { GlobalConstant } from './constants/App.Constants';
import { StorageKey } from './constants/App.Enums';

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
    private chatService: ChatService
  ) {}
  ngOnInit() {
    this.chatService.isChatEnabled().subscribe(isChatEnabled => {
      this.chatWindowSettings(isChatEnabled);
    });
    if (!this.hasActiveToken) {
      this.helperService.clearLocalStorage();
      this.helperService.redirectToURL(GlobalConstant.loginRoute);
      this.instantNotificationSignalRService.stop();
    }
  }

  get userId() {
    return this.helperService.getLocalStorage(StorageKey.UserId);
  }

  get hasActiveToken() {
    return this.helperService.hasActiveToken();
  }

  chatWindowSettings(isChatEnabled) {
    if (isChatEnabled) {
      this.adapter = new HpmsChatAdapter(this.chatService);
      this.chatEnabled = true;
    } else {
      this.adapter = undefined;
      this.chatEnabled = false;
    }
  }
}
