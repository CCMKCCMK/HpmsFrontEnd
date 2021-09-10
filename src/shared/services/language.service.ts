import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { ConfigService } from './config-service';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  constructor(public translate: TranslateService, private configService: ConfigService) {}

  configApplicationLanguage() {
    this.translate.addLangs(this.availableLanguages);
    this.translate.setDefaultLang(this.defaultLanguage);
    this.changeLanguage(this.lastUsedLanguage);
  }

  changeLanguage(language) {
    if (this.availableLanguages?.some(i => i == language)) {
      this.translate.use(language);
      localStorage.setItem(GlobalConstant.language, language);
    }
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
