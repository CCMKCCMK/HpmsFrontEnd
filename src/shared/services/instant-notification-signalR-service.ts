import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@Microsoft/signalr';
import { environment } from '@environments/environment';
import { HelperService } from './helper.service';
import { SignalRNotificationResponse } from '@shared/models/signalR-notification-reponse.model';
import { SnackBarService } from './snack.bar.service';
import { StorageKey } from 'app-hpms/constants/App.Enums';

@Injectable({
  providedIn: 'root'
})
export class InstantNotificationSignalRService {
  private _hubConnection: HubConnection;
  private loginUser: string = '';
  constructor(private helperService: HelperService, private snackBarService: SnackBarService) {}

  initialize() {
    this.loginUser = this.helperService.getLocalStorage(StorageKey.UserId);
    this.createConnection();
    this.registerOnServerEvents();
    this.startConnection();
  }

  public stop() {
    if (this._hubConnection) {
      this._hubConnection.stop();
      this._hubConnection = undefined;
    }
  }
  private createConnection() {
    const hubUrl = environment.hpmsNotificationHub;
    this._hubConnection = new HubConnectionBuilder().withUrl(hubUrl).build();
    this._hubConnection.serverTimeoutInMilliseconds = environment.serverTimeoutInMilliseconds;
  }

  private startConnection(): void {
    if (!this._hubConnection) {
      return;
    }
    this._hubConnection
      .start()
      .then(() => {})
      .catch(() => {
        // setTimeout(() => {
        //   this.startConnection();
        // }, 300);
      });
  }

  private registerOnServerEvents(): void {
    this._hubConnection.on(this.loginUser, (response: SignalRNotificationResponse) => {
      debugger;
      this.snackBarService.infoNotification('Alert', response?.data);
    });
    this._hubConnection.onclose(() => {
      this.startConnection();
    });
  }
}
