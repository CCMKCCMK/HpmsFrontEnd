import { Injectable } from '@angular/core';
import { InstantNotificationSignalRService } from './instant-notification-signalR-service';
import { ChatAdapter } from 'ng-chat';
import { HpmsHubAdapter } from '@shared/hpms-hub-adapter/hpms-hub-adapter';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private _adapter: ChatAdapter;
  constructor(private instantNotificationSignalRService: InstantNotificationSignalRService) {}
  public initChatAdapter(): Observable<any> {
    this._adapter = new HpmsHubAdapter(this.instantNotificationSignalRService);
    return of({});
  }
  public get adapter(): ChatAdapter {
    return this._adapter;
  }
  public disposeAdapter() {
    this._adapter = undefined;
  }
}
