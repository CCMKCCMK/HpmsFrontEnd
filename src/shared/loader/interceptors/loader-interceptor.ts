import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { LoaderService } from '../services/loader.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { AppConstants, GlobalConstant } from 'app-hpms/constants/App.Constants';
import { ToastNotificationType } from '@shared/models/toast-notification-type';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
  constructor(private loaderService: LoaderService, private snackBarService: SnackBarService, public helperService: HelperService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    for (let index = 0; index < AppConstants.skipLoaderInterceptor.length; index++) {
      if (req.url.indexOf(AppConstants.skipLoaderInterceptor[index]) > -1) {
        return next.handle(req);
      }
    }
    this.loaderService.show();
    return next.handle(req).pipe(
      tap(
        event => {
          if (event instanceof HttpResponse) {
            this.loaderService.hide();
          }
        },
        error => {
          this.loaderService.hide();
          if (error.status === 0 || error.status === 401) {
            this.helperService.clearLocalStorage();
            this.logout();
            setTimeout(() => {
              this.snackBarService.infoNotification('Token Expired', 'Token Expired,Please relogin ');
            }, 1000);
          }
        }
      )
    );
  }
  logout() {
    this.helperService.redirectToURL(GlobalConstant.loginRoute);
  }
}
