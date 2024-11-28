import { Component, OnInit } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';
import { HeaderMenuService } from '../services/header-menu.service';
import { filter } from 'rxjs/operators';
import { UserSettingsPreloaderService } from '@shared/services/user-settings-pre-loader.service';
import { ChatService } from '@shared/services/chat.service';
import { ChatAdapter } from 'ng-chat';
import { HpmsHubAdapter } from '@shared/hpms-hub-adapter/hpms-hub-adapter';
import { HelperService } from '@shared/services/helper.service';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { NavigationStart, Router } from '@angular/router';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-app-landing-layout',
  templateUrl: './app-landing-layout.component.html',
  styleUrls: ['./app-landing-layout.component.scss']
})
export class AppLandingLayoutComponent implements OnInit {
  private isLoginScreen = true;
  private topBarHiddenRoutes = ['login', 'termsAndCondition', 'privacyPolicy'];
  private routeUrl: string;
  toolBarItems: RouteData[] = [];
  parentPath: string = '';
  chatEnabled = false;
  public adapter: ChatAdapter;
  constructor(
    private helperService: HelperService,
    public menuService: MenuService,
    private headerMenuService: HeaderMenuService,
    private chatService: ChatService,
    private userSettingsPreloaderService: UserSettingsPreloaderService,
    private router: Router
  ) {}

  ngOnInit() {
    this.router.events.pipe(filter((e): e is NavigationStart => e instanceof NavigationStart)).subscribe(event => {
      this.checkForLoginScreen(event.url);
      if (this.isLoggedIn && !this.isLoginScreen) {
        // this.turnOnSignalRSubscribers();
        this.initSiteLayoutMenuVisibility(event.url);
      } else {
        //    this.turnOffSignalRSubscribers();
        // this.setMenuVisibilityTo(false);
      }
    });
    this.subscribeSubMenus();
  }
  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0 && !this.hideMenusByRouteUrl;
  }
  private initSiteLayoutMenuVisibility(routeUrl: string) {
    this.routeUrl = routeUrl;
    this.userSettingsPreloaderService.init().subscribe();
  }

  private subscribeSubMenus() {
    this.headerMenuService.activeRoutePath$.pipe(filter(x => Boolean(x))).subscribe(routePath => {
      this.parentPath = routePath;
      this.toolBarItems = this.menuService.getModuleMenus(routePath);
    });
  }
  private get hideMenusByRouteUrl(): boolean {
    const rootRoutePath = this.routeUrl?.startsWith('/') ? this.routeUrl?.substring(1) : this.routeUrl;
    const pathUri = rootRoutePath?.substring(rootRoutePath.lastIndexOf('/') + 1);
    return this.topBarHiddenRoutes.indexOf(pathUri) > -1;
  }
  private checkForLoginScreen(url) {
    this.isLoginScreen = url === GlobalConstant.DefaultRoute || url === GlobalConstant.DefaultRoute + this.topBarHiddenRoutes[0];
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
