import { HelperService } from '@shared/services/helper.service';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { tap, catchError } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { ChangePassword } from '../model/change-password.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { StorageKey } from 'app-hpms/constants/App.Enums';
import { Observable, Subject } from 'rxjs';
import { LanguageService } from '@shared/services/language.service';

@Injectable({ providedIn: 'root' })
export class ChangePasswordService {
  private _showChangePassword$ = new Subject<boolean>();
  constructor(
    private helperService: HelperService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private languageService: LanguageService
  ) {}
  showChangePassword$(): Observable<boolean> {
    return this._showChangePassword$.asObservable();
  }
  changePassword(changePassword: ChangePassword) {
    return this.baseService.post(ApiUrl.changePassword, changePassword).pipe(
      tap(() => this.snackBarService.successNotification('', this.successNotificationMessage)),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }

  get successNotificationMessage() {
    return this.languageService.translate('accounts.changePassword.successNotification');
  }

  get loginUserEmailId(): string {
    const loginUserEmailId = this.helperService.getLocalStorage(StorageKey.LoginUserEmailId);
    return loginUserEmailId;
  }
  displayChangePassword(value: boolean) {
    this._showChangePassword$.next(value);
  }
}
