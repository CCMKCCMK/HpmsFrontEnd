import { Component, Input } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';

@Component({
  selector: 'hpms-navbar',
  templateUrl: './hpms.navbar.component.html',
  styleUrls: ['./hpms.navbar.component.scss']
})
export class HpmsNavbarComponent {
  @Input() toolBarItems: RouteData[] = [];

  constructor(private helperService: HelperService) {}
  logout() {
    this.helperService.clearLocalStorage();
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }
}
