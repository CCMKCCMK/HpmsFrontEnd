import { Injectable } from '@angular/core';
import { catchError, concatMap, tap } from 'rxjs/operators';
import { BaseService } from '../../shared/services/base.service';
import { ApplicationSettings } from '../commons/model/application-settings.model';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';
import { HelperService } from '@shared/services/helper.service';
import { UserSettingsPreloaderService } from '@shared/services/user-settings-pre-loader.service';

@Injectable({ providedIn: 'root' })
export class AppSettingsService {
  private _applicationSettings: ApplicationSettings;
  constructor(
    private baseService: BaseService,
    private appCustomSettingsService: AppCustomSettingsService,
    private helperService: HelperService
  ) {}
  initApplicationSettings() {
    return this.baseService.get<ApplicationSettings>('applicationSettings').pipe(
      tap(appSettings => (this._applicationSettings = appSettings)),
      concatMap(() => this.appCustomSettingsService.initSettings()),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  get applicationSettings(): ApplicationSettings {
    return this._applicationSettings;
  }
}
