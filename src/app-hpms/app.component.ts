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
  ngOnInit() {
    if (!this.helperService.hasActiveToken()) {
      this.helperService.clearLocalStorage();
      this.helperService.redirectToURL(GlobalConstant.loginRoute);
    }
  }
}
