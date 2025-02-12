import { ChatAdapter, IChatGroupAdapter, Group, Message, ParticipantResponse } from 'ng-chat';
import { Observable, of } from 'rxjs';
import * as signalR from '@Microsoft/signalr';
import { catchError, tap } from 'rxjs/operators';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { SignalRNotificationResponse } from '@shared/models/signalR-notification-reponse.model';
import { SignalRHubConstants } from './signalr-hub.constants';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';

export class HpmsHubAdapter extends ChatAdapter implements IChatGroupAdapter {
  private friendList: ParticipantResponse[];
  constructor(private instantNotificationSignalRService: InstantNotificationSignalRService) {
    super();
    this.initializeConnection();
  }

  private get loginUserEmailId(): string {
    return localStorage.getItem(StorageKey.LoginUserEmailId);
  }

  private get userName() {
    return localStorage.getItem(StorageKey.UserName);
  }

  get hubConnection(): signalR.HubConnection {
    return this.instantNotificationSignalRService.chatHub;
  }

  private initializeConnection(): void {
    setTimeout(() => {
      this.joinRoom();
      this.initializeListeners();
    }, 800);
  }

  private initializeListeners(): void {
    this.hubConnection?.on(SignalRHubConstants.HpmsChatMessageReceived, (participant, message) => {
      // Handle the received message to ng-chat
      this.onMessageReceived(participant, message);
    });

    this.hubConnection?.on(SignalRHubConstants.HpmsChatActiveUsersListUpdate, (participantsResponse: Array<ParticipantResponse>) => {
      // Use polling for the friends list for this simple group example
      // If you want to use push notifications you will have to send filtered messages through your hub instead of using the "All" broadcast channel
      participantsResponse.forEach(item => {
        const userIndex = this.friendList.findIndex(
          fl => fl.participant.id == item.participant.id && item.participant.id != this.loginUserEmailId
        );
        if (userIndex >= 0) {
          this.friendList[userIndex] = item;
        }
      });
      this.onFriendsListChanged(this.friendList);
    });

    this.hubConnection?.on(SignalRHubConstants.HpmsSendNotification, (response: SignalRNotificationResponse) => {
      if (response?.receiveUser == this.loginUserEmailId) {
        this.instantNotificationSignalRService.infoNotification(response);
      }
    });
  }

  joinRoom(): void {
    if (this.hubConnection && this.hubConnection.state == signalR.HubConnectionState.Connected) {
      this.hubConnection?.send(SignalRHubConstants.HpmsChatJoin, this.userName, this.loginUserEmailId);
    }
  }

  listFriends(): Observable<ParticipantResponse[]> {
    // List connected users to show in the friends list
    // Sending the userId from the request body as this is just a demo
    return this.instantNotificationSignalRService.loadChatUsers(this.loginUserEmailId).pipe(
      tap((res: any) => (this.friendList = res)),
      catchError((error: any) => Observable.throw(error.error || 'Server error'))
    );
  }

  getMessageHistory(destinataryId: any): Observable<Message[]> {
    // This could be an API call to your web application that would go to the database
    // and retrieve a N amount of history messages between the users.
    return of([]);
  }

  sendMessage(message: Message): void {
    if (this.hubConnection && this.hubConnection.state == signalR.HubConnectionState.Connected) {
      message.fromId = this.loginUserEmailId;
      this.hubConnection?.send(SignalRHubConstants.HpmsChatsendMessage, message);
    }
  }

  groupCreated(group: Group): void {
    this.hubConnection?.send(SignalRHubConstants.HpmsChatGroupCreated, group);
  }
}
