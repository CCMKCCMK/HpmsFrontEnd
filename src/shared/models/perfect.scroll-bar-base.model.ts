import { HelperService } from '@shared/services/helper.service';
import { Location } from '@angular/common';
import 'rxjs/add/operator/filter';
import { Router } from '@angular/router';
export abstract class PerfectScrollbarBase {
  isLogedIn = false;
  constructor(public location: Location, public router: Router, public helperService: HelperService) {}


  get isLoggedin() {
    return this.helperService.hasActiveToken();
  }
}
