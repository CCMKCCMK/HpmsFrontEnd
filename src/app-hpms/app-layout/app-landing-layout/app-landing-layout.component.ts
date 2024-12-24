import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';
import { ChatAdapter } from 'ng-chat';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { ChatService } from '@shared/services/chat.service';

@Component({
  selector: 'hpms-app-landing-layout',
  templateUrl: './app-landing-layout.component.html',
  styleUrls: ['./app-landing-layout.component.scss']
})
export class AppLandingLayoutComponent implements OnInit, OnDestroy {
  private routeUrl: string;
  toolBarItems: RouteData[] = [];
  parentPath: string = '';
  constructor(
    private helperService: HelperService,
    public menuService: MenuService,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private chatService: ChatService
  ) {}
  ngOnInit(): void {
    this.chatService?.initChatAdapter()?.subscribe();
  }
  ngOnDestroy(): void {
    this.disposeSignalRAndChat();
  }
  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0 && !this.hideMenusByRouteUrl;
  }

  headerNavClick($routePath: string) {
    this.parentPath = $routePath;
    this.toolBarItems = this.menuService.getModuleMenus($routePath);
  }

  get userId() {
    return this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
  }
  get chatAdapter(): ChatAdapter {
    return this.chatService?.adapter;
  }
  private get hideMenusByRouteUrl(): boolean {
    return this.helperService.hideMenusByRouteUrl(this.routeUrl);
  }
  private disposeSignalRAndChat() {
    this.instantNotificationSignalRService?.stop();
    this.chatService.disposeAdapter();
  }
}
