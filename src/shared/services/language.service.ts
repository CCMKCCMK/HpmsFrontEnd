import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { ConfigService } from './config-service';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  constructor(public translateService: TranslateService, private configService: ConfigService) {}

  configApplicationLanguage() {
    this.translateService.addLangs(this.availableLanguages);
    this.translateService.setDefaultLang(this.defaultLanguage);
    this.changeLanguage(this.lastUsedLanguage);
  }

  changeLanguage(language) {
    if (this.availableLanguages?.some(i => i == language)) {
      this.translateService.use(language);
      localStorage.setItem(GlobalConstant.language, language);
    }
  }

  translate(key: string, params?: Object) {
    return this.translateService.instant(key, params);
  }

  private get lastUsedLanguage() {
    return localStorage.getItem(GlobalConstant.language);
  }

  private get defaultLanguage() {
    const defaultLanguage = this.configService?.configuration?.defaultLanguage;
    return defaultLanguage || 'en';
  }

  private get availableLanguages() {
    const supportedLanguages = this.configService?.configuration?.supportedLanguages;
    return supportedLanguages?.length > 0 ? supportedLanguages : [this.defaultLanguage];
  }
}
