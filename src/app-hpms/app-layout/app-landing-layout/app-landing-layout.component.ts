import { Component, OnInit } from '@angular/core';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { MenuService } from 'app-hpms/services/menu.service';
import { HeaderMenuService } from '../services/header-menu.service';
import { concatMap, filter } from 'rxjs/operators';
import { UserSettingsPreloaderService } from '@shared/services/user-settings-pre-loader.service';
import { ChatService } from '@shared/services/chat.service';
import { ChatAdapter } from 'ng-chat';
import { HpmsHubAdapter } from '@shared/hpms-hub-adapter/hpms-hub-adapter';
import { HelperService } from '@shared/services/helper.service';
import { StorageKey } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-app-landing-layout',
  templateUrl: './app-landing-layout.component.html',
  styleUrls: ['./app-landing-layout.component.scss']
})
export class AppLandingLayoutComponent implements OnInit {
  toolBarItems: RouteData[] = [];
  parentPath: string = '';
  chatEnabled = false;
  public adapter: ChatAdapter;
  constructor(
    private helperService: HelperService,
    public menuService: MenuService,
    private headerMenuService: HeaderMenuService,
    private chatService: ChatService,
    private userSettingsPreloaderService: UserSettingsPreloaderService
  ) {}

  ngOnInit() {
    this.userSettingsPreloaderService
      .init()
      .pipe(concatMap(() => this.chatService.isChatEnabled()))
      .subscribe(isChatEnabled => {
        this.chatWindowSettings(isChatEnabled);
      });
    this.subscribeSubMenus();
  }
  private subscribeSubMenus() {
    this.headerMenuService.activeRoutePath$.pipe(filter(x => Boolean(x))).subscribe(routePath => {
      this.parentPath = routePath;
      this.toolBarItems = this.menuService.getModuleMenus(routePath);
    });
  }

  get userId() {
    return this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
  }
  get hideNavBar(): boolean {
    return window.location.pathname?.indexOf('dashboard') > -1 || this.parentPath?.indexOf('dashboard') > -1;
  }

  get hasActiveToken() {
    return this.helperService.hasActiveToken();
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
