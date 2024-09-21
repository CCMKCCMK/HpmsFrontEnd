import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppConfig } from './model/app-config.model';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private appConfig: AppConfig;
  constructor(private httpClient: HttpClient) {}
  initCustomConfigBeforeLogin() {
    return this.httpClient.get<AppConfig>('./app-config.json').pipe(
      tap(config => {
        this.appConfig = config;
      })
    );
  }
  initCustomConfig() {
    this.httpClient.get<AppConfig>('./app-config.json').subscribe(config => {
      this.appConfig = config;
    });
  }
  get configuration(): AppConfig {
    return this.appConfig;
  }
}
