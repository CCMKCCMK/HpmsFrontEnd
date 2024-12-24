import { Component, OnInit } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from './constants/App.Constants';

@Component({
  selector: 'hpms-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  constructor(private helperService: HelperService) {}
  ngOnInit(): void {
    const routeUrl = window?.location?.hash?.substring(1);
    if (routeUrl && routeUrl.lastIndexOf('login') > -1 && !this.isLoggedIn) {
      this.helperService.redirectToURL(GlobalConstant.loginRoute);
    }
  }

  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0;
  }
}
