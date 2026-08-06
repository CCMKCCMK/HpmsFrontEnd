import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';
import { ChatAdapter } from 'ng-chat';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { InstantNotificationSignalRService } from '@shared/services/instant-notification-signalR-service';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { ChatService } from '@shared/services/chat.service';
import { Router } from '@angular/router';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';

@Component({
  selector: 'hpms-app-landing-layout',
  templateUrl: './app-landing-layout.component.html',
  styleUrls: ['./app-landing-layout.component.scss']
})
export class AppLandingLayoutComponent implements OnInit, OnDestroy {
  private routeUrl: string;
  toolBarItems: RouteData[] = [];
  parentPath: string = '';
  breadcrumbList: Array<any> = [];
  constructor(
    private _router: Router,
    private helperService: HelperService,
    public menuService: MenuService,
    private instantNotificationSignalRService: InstantNotificationSignalRService,
    private chatService: ChatService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {}
  ngOnInit(): void {
    this.convertMenus();
    this.initParentPathFromUrl();
    this.listenRouting();
    this.chatService?.initChatAdapter()?.subscribe();
  }
  ngOnDestroy(): void {
    this.disposeSignalRAndChat();
  }
  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0 && !this.hideMenusByRouteUrl;
  }
  get enableChat(): boolean {
    return this.appCustomSettingsService?.settings?.enableChat;
  }
  get enableLLMAI(): boolean {
    return this.helperService?.appGeneralSettings?.enableLLMAI;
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
  private convertMenus() {
    if (this.menuService?.flatRouteItems?.length === 0) {
      this.menuService.convertHierarchyRouteToFlattRoute(this.menuService.menus);
    }
  }

  private initParentPathFromUrl() {
    const currentUrl = this._router.url || window.location.hash || '';
    this.syncStateWithUrl(currentUrl);
  }

  private listenRouting() {
    this._router.events.subscribe((event: any) => {
      const url = event?.urlAfterRedirects || event?.url || this._router.url;
      if (url && typeof url === 'string') {
        this.syncStateWithUrl(url);
        const layOut = '/layout';
        const fullUrlWithoutLayout = url?.substring(layOut.length + 1);
        const currentPath = this.menuService?.flatRouteItems?.find(x => x?.path === fullUrlWithoutLayout);
        this.breadcrumbList = [];
        this.upateParentPathBreadCrumb(currentPath);
        this.breadcrumbList = this.breadcrumbList.reverse();
      }
    });
  }

  private syncStateWithUrl(url: string) {
    if (!url) return;
    const userMenus = this.menuService.menus || this.helperService.userMenus || [];
    const matchedRoot = userMenus.find(menu => url.includes(menu.path) || (menu.path && url.indexOf(menu.path) > -1));
    if (matchedRoot) {
      this.parentPath = matchedRoot.path;
      this.toolBarItems = this.menuService.getModuleMenus(matchedRoot.path);
    }
  }
  private upateParentPathBreadCrumb(currentPath: any) {
    if (currentPath) {
      const isExist = this.breadcrumbList?.find(x => x?.name === currentPath?.title && x?.path === currentPath?.path);
      if (!isExist) {
        this.breadcrumbList.push({
          name: currentPath.title,
          path: currentPath?.path
        });
      }
      const previousPath = this.menuService?.flatRouteItems?.find(x => x?.path === currentPath?.parentPath);
      if (previousPath) {
        this.upateParentPathBreadCrumb(previousPath);
      }
    }
  }
}
