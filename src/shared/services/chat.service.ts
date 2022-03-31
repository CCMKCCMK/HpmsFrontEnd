import { Injectable } from '@angular/core';
import * as signalR from '@Microsoft/signalr';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { ParticipantResponse } from 'ng-chat';
import { Observable, Subject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { BaseService } from './base.service';
import { SnackBarService } from './snack.bar.service';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  hideChatWindow = false;
  private isChatEnabled$ = new Subject<boolean>();
  private chatHubConnection: signalR.HubConnection;

  constructor(private baseService: BaseService, private snackBarService: SnackBarService) {}

  loadChatUsers(loginEmailId: string): Observable<ParticipantResponse[]> {
    const url = ApiUrl.Chat.ItemsList + loginEmailId;
    return this.baseService.get(url).pipe(
      tap((items: ParticipantResponse[]) => {
        this.hideChatWindow = items?.length > 0;
      }),
      catchError(() => {
        this.hideChatWindow = false;
        return [];
      })
    );
  }

  isChatEnabled() {
    return this.isChatEnabled$;
  }

  enableChat() {
    this.isChatEnabled$.next(true);
  }

  disableChat() {
    this.isChatEnabled$.next(false);
    if (this.chatHubConnection && this.chatHubConnection.state == signalR.HubConnectionState.Connected) {
      this.chatHubConnection.stop();
      this.chatHubConnection = undefined;
    }
  }

  createChatHub() {
    this.chatHubConnection = new signalR.HubConnectionBuilder().withUrl(this.notificationUrl + ApiUrl.Chat.ChatHub).build();
  }

  get chatHub() {
    return this.chatHubConnection;
  }

  get notificationUrl() {
    return this.baseService.notificationUrl;
  }

  infoNotification(response) {
    this.snackBarService.infoNotification('Alert', response?.data);
  }
}
