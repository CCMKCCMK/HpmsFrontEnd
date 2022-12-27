import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, LOCALE_ID, APP_INITIALIZER } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppHpmsRoutingModule } from './app.hpms.routing';
import { AppComponent } from './app.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HTTP_INTERCEPTORS, HttpClientModule, HttpClient } from '@angular/common/http';
import { LoaderModule } from '@shared/loader/loader.module';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { BrowserModule } from '@angular/platform-browser';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { TokenInterceptor } from './services/token-interceptor ';
import { FormsModule } from '@angular/forms';
import { ScreenPermissionModalComponent } from './screen-permission-modal/screen-permission-modal.component';
import { registerLocaleData } from '@angular/common';
import locale from '@angular/common/locales/en';
import { NgChatModule } from 'ng-chat';
import { ConfigService } from '@shared/services/config-service';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { AppHpmsLanguageModule } from './app-hpms-language/app-hpms-language.module';
import { AppLayoutModule } from './app-layout/app-layout.module';

registerLocaleData(locale);

@NgModule({
  imports: [
    AppLayoutModule,
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    FormsModule,
    LoaderModule,
    HttpClientModule,
    RouterModule,
    ClarityModule,
    CustomControlsModule,
    AppHpmsRoutingModule,
    AppHpmsLanguageModule,
    NgChatModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpTranslateLoader,
        deps: [HttpClient]
      }
    })
  ],
  declarations: [AppComponent, PageNotFoundComponent, ScreenPermissionModalComponent],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: appInitializerFn,
      multi: true,
      deps: [ConfigService]
    },
    { provide: LOCALE_ID, useValue: 'en_IN' },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },

    ConfirmDialogService
  ],
  bootstrap: [AppComponent]
})
export class AppHpmsModule {}
export function appInitializerFn(configService: ConfigService) {
  return () => {
    return configService.initCustomConfig();
  };
}

export function httpTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http);
}
