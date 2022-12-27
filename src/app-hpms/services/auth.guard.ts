import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { HelperService } from '@shared/services/helper.service';
import { HeaderMenuService } from 'app-hpms/app-layout/services/header-menu.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private headerMenuService: HeaderMenuService, private helperService: HelperService) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.helperService.hasActiveToken()) {
      this.headerMenuService.displayHeaderNav(true);
      return true;
    } else {
      this.headerMenuService.displayHeaderNav(false);
      this.helperService.clearLocalStorage();
      this.router.navigate([GlobalConstant.loginRoute], { queryParams: { redirectUrl: state.url } });
      return false;
    }
  }
}
