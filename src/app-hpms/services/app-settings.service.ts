import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';
import { BaseService } from '../../shared/services/base.service';
import { ApplicationSettings } from '../commons/model/application-settings.model';

@Injectable({ providedIn: 'root' })
export class AppSettingsService {
  private _applicationSettings: ApplicationSettings;
  constructor(private baseService: BaseService) {}
  initApplicationSettings() {
    return this.baseService
      .get<ApplicationSettings>('applicationSettings')
      .pipe(tap(appSettings => (this._applicationSettings = appSettings)));
  }
  get applicationSettings(): ApplicationSettings {
    return this._applicationSettings;
  }
}
