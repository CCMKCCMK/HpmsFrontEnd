import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@Microsoft/signalr';
import { environment } from '@environments/environment';
import { HelperService } from './helper.service';
import { SignalRNotificationResponse } from '@shared/models/signalR-notification-reponse.model';
import { SnackBarService } from './snack.bar.service';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { ConfigService } from './config-service';
import { Observable, of } from 'rxjs';
import { SignalRHubConstants } from '@shared/hpms-hub-adapter/signalr-hub.constants';
import { BaseService } from './base.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { ParticipantResponse } from 'ng-chat';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class InstantNotificationSignalRService {
  private _hubConnection: HubConnection;
  private loginUser: string = '';
  constructor(
    private helperService: HelperService,
    private snackBarService: SnackBarService,
    private baseService: BaseService,
    private configService: ConfigService
  ) {}

  initialize(): Observable<any> {
    this.loginUser = this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
    this.createConnection();
    this.startConnection(true);
    return of({});
  }

  loadChatUsers(loginEmailId: string): Observable<ParticipantResponse[]> {
    const url = ApiUrl.Chat.ItemsList + loginEmailId;
    return this.baseService.get(url).pipe(
      tap((items: ParticipantResponse[]) => {
        //this.hideChatWindow = items?.length > 0;
      }),
      catchError(() => {
        // this.hideChatWindow = false;
        return [];
      })
    );
  }
  public stop() {
    if (this._hubConnection) {
      this._hubConnection.stop();
      this._hubConnection = undefined;
    }
  }

  get chatHub() {
    return this._hubConnection;
  }
  infoNotification(response) {
    this.snackBarService.infoNotification('Alert', response?.data);
  }
  private createConnection() {
    const hubUrl = `${this.configService?.configuration?.apiBaseUrl}${this.configService?.configuration?.notificationHub}`;
    this._hubConnection = new HubConnectionBuilder().withUrl(hubUrl).build();
    this._hubConnection.serverTimeoutInMilliseconds = environment.serverTimeoutInMilliseconds;
  }

  private startConnection(subscribeReceive?: Boolean): void {
    if (!this._hubConnection || this._hubConnection.state === HubConnectionState.Connected) {
      return;
    }
    this._hubConnection
      .start()
      .then(() => {
        console.log('Connection established with SignalR hub');
        if (subscribeReceive) {
          this.registerOnServerEvents();
        }
      })
      .catch(error => {
        console.error('Error connecting to SignalR hub:', error);
      });
  }

  private registerOnServerEvents(): void {
    this._hubConnection.on(SignalRHubConstants.HpmsSendNotification, (response: SignalRNotificationResponse) => {
      if (response?.receiveUser == this.loginUser) {
        this.snackBarService.infoNotification('Alert', response?.data);
      }
    });
    this._hubConnection.onclose(() =>
      setTimeout(() => {
        this.startConnection();
      }, 5000)
    );
  }
}
