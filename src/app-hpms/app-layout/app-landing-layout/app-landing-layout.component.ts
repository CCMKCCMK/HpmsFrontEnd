import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';
import { filter } from 'rxjs/operators';
import { ChatAdapter } from 'ng-chat';
import { HelperService } from '@shared/services/helper.service';
import { NavigationStart, Router } from '@angular/router';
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
  private isLoginScreen = true;
  private topBarHiddenRoutes = ['login', 'termsAndCondition', 'privacyPolicy'];
  private routeUrl: string;
  toolBarItems: RouteData[] = [];
  parentPath: string = '';
  chatEnabled: boolean = true;
  constructor(
    private helperService: HelperService,
    public menuService: MenuService,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private chatService: ChatService,
    private router: Router
  ) {}
  ngOnDestroy(): void {
    this.disposeSignalRAndChat();
  }

  ngOnInit() {
    this.router.events.pipe(filter((e): e is NavigationStart => e instanceof NavigationStart)).subscribe(event => {
      this.checkForLoginScreen(event.url);
      if (this.isLoggedIn && !this.isLoginScreen) {
        this.initSiteLayoutMenuVisibility(event.url);
      }
    });
  }
  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0 && !this.hideMenusByRouteUrl;
  }
  private initSiteLayoutMenuVisibility(routeUrl: string) {
    this.routeUrl = routeUrl;
  }

  headerNavClick($routePath: string) {
    this.parentPath = $routePath;
    this.toolBarItems = this.menuService.getModuleMenus($routePath);
  }

  get userId() {
    return this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
  }
  public get chatAdapter(): ChatAdapter {
    return this.chatService?.adapter;
  }
  private get hideMenusByRouteUrl(): boolean {
    return this.helperService.hideMenusByRouteUrl(this.routeUrl);
  }
  private checkForLoginScreen(url) {
    this.isLoginScreen = url === GlobalConstant.DefaultRoute || url === GlobalConstant.DefaultRoute + this.topBarHiddenRoutes[0];
  }
  private disposeSignalRAndChat() {
    this.instantNotificationSignalRService?.stop();
    this.chatService.disposeAdapter();
    this.chatEnabled = false;
  }
}
