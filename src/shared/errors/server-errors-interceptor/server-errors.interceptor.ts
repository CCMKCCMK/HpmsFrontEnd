import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, retryWhen, concatMap, delay, catchError } from 'rxjs/operators';
import { HelperService } from '@shared/services/helper.service';

@Injectable()
export class ServerErrorsInterceptor implements HttpInterceptor {
  constructor(
    private helperService: HelperService
  ) { }
  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      tap((response: HttpEvent<any>) => { }),
      retryWhen(errors =>
        errors.pipe(
          concatMap((error, count) => {
            if (
              count < 5 /*AppConstants.onError.requestRetryCount*/
              // && AppConstants.onError.retryRequestForStatus.indexOf(error.status) >
              // -1
            ) {
              return of(error.status);
            } else {
              if (
                error instanceof HttpErrorResponse &&
                error.status === 2// inValidAccessTokenStatusCode
              ) {
                // this.tokenService.clearRefreshTokenCallback();
                this.helperService.postLogoutCleanup();
              }
              return throwError(error);
            }
          }),
          delay(1000)
        )
      )
    );
  }
}
