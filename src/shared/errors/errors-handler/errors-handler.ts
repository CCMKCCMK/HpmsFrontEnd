import { ErrorHandler, Injectable, Injector } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
@Injectable()
export class ErrorsHandler implements ErrorHandler {
  constructor(private injector: Injector) {}

  handleError(error: Error | HttpErrorResponse) {
    // const notificationService = this.injector.get(NotificationService);
    const router = this.injector.get(Router);
    const chunkFailedMessage = /Loading chunk [\d]+ failed/;

    if (chunkFailedMessage.test(error.message)) {
      window.location.reload();
      return;
    }
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        console.log(`${error.status} - ${error.error} - ${error.message}`);
        return;
      }
      // Server error happened
      if (!navigator.onLine) {
        console.log(`${error.status} - ${error.error} - ${error.message}`);
        return;
      }
      // Http Error
      console.log(`${error.status} - ${error.message}`);
      let errorMessage = 'Error Processing Your Request. Please try again in few minutes';
      if (error.error != null) {
        errorMessage = 'Server Error - ' + error.error;
      }
      console.log(errorMessage);
      return;
    } else {
      // Client Error Happend
      console.log(error);
      router.navigate(['/error'], { queryParams: { error: error } });
    }
  }
}
