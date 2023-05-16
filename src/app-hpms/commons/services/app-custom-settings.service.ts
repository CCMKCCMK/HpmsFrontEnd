import { BaseService } from '@shared/services/base.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable, of } from 'rxjs';
import { AppCustomSettings } from '../model/app-custom-settings.model';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AppCustomSettingsService {
  private _appCustomSettings: AppCustomSettings;
  constructor(private baseService: BaseService) {}
  initSettings(): Observable<AppCustomSettings> {
    if (this._appCustomSettings) {
      return of(this._appCustomSettings);
    }
    return this.baseService.getJson<AppCustomSettings>(ApiUrl.appCustomSettings).pipe(tap(data => (this._appCustomSettings = data)));
  }
  get settings(): AppCustomSettings {
    if (!this._appCustomSettings) {
      this.initSettings().subscribe();
    }
    return this._appCustomSettings;
  }
}
