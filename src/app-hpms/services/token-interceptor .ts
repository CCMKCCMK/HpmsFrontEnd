import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpHeaders } from '@angular/common/http';
import { HelperService } from '@shared/services/helper.service';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { Observable } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class TokenInterceptor implements HttpInterceptor {
  constructor(public helperService: HelperService) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!(request.url.indexOf(GlobalConstant.loginRoute) > -1)) {
      const bearerToken = 'Bearer ' + this.helperService.getAccessToken();
      const authReq = request.clone({
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
          Authorization: bearerToken
        })
      });
      return next.handle(authReq);
    }

    return next.handle(request);
  }
}
