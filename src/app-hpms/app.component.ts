import { Component, OnDestroy } from '@angular/core';
import { LanguageService } from '../shared/services/language.service';
import { BehaviorSubject, Subscription } from 'rxjs';
import { NavigationStart, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from './constants/App.Constants';
import { UserSettingsPreloaderService } from '@shared/services/user-settings-pre-loader.service';
import { Observable } from 'rxjs-compat';
import { HeaderMenuService } from './app-layout/services/header-menu.service';
import { RouteData } from './commons/model/route-data.model';
import { MenuService } from './services/menu.service';

@Component({
  selector: 'hpms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  private _displayMenuSubscription: Subscription;
  private _isMenuVisible = new BehaviorSubject<boolean>(false);
  private isLoginScreen = true;
  private topBarHiddenRoutes = ['login', 'termsAndCondition', 'privacyPolicy'];
  private routeUrl: string;
  toolBarItems: RouteData[] = [];
  parentPath: string = '';
  constructor(
    private languageService: LanguageService,
    private router: Router,
    private helperService: HelperService,
    private headerMenuService: HeaderMenuService,
    public menuService: MenuService,
    private userSettingsPreloaderService: UserSettingsPreloaderService
  ) {
    this.languageService.configApplicationLanguage();
    this.router.events.pipe(filter((e): e is NavigationStart => e instanceof NavigationStart)).subscribe(event => {
      this.checkForLoginScreen(event.url);
      if (this.isLoggedIn && !this.isLoginScreen) {
        // this.turnOnSignalRSubscribers();
        this.initSiteLayoutMenuVisibility(event.url);
      } else {
        //    this.turnOffSignalRSubscribers();
        this.setMenuVisibilityTo(false);
      }
    });
    this.subscribeSubMenus();
  }

  ngOnDestroy(): void {
    this._displayMenuSubscription?.unsubscribe();
  }
  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0 && !this.hideMenusByRouteUrl;
  }
  get isMenuVisible$(): Observable<boolean> {
    return this._isMenuVisible.asObservable();
  }
  private initSiteLayoutMenuVisibility(routeUrl: string) {
    this.routeUrl = routeUrl;
    this.userSettingsPreloaderService.init().subscribe(() => this.setMenuVisibilityBasedOnRouteURL());
  }

  private subscribeSubMenus() {
    this.headerMenuService.activeRoutePath$.pipe(filter(x => Boolean(x))).subscribe(routePath => {
      this.parentPath = routePath;
      this.toolBarItems = this.menuService.getModuleMenus(routePath);
    });
  }
  private setMenuVisibilityBasedOnRouteURL() {
    if (this.hideMenusByRouteUrl) {
      this.setMenuVisibilityTo(false);
    } else {
      this.setMenuVisibilityTo(true);
    }
  }
  private get hideMenusByRouteUrl(): boolean {
    const rootRoutePath = this.routeUrl?.startsWith('/') ? this.routeUrl?.substring(1) : this.routeUrl;
    const pathUri = rootRoutePath?.substring(rootRoutePath.lastIndexOf('/') + 1);
    return this.topBarHiddenRoutes.indexOf(pathUri) > -1;
  }
  private checkForLoginScreen(url) {
    this.isLoginScreen = url === GlobalConstant.DefaultRoute || url === GlobalConstant.DefaultRoute + this.topBarHiddenRoutes[0];
  }
  private setMenuVisibilityTo(state: boolean) {
    this._isMenuVisible.next(state);
  }
}
