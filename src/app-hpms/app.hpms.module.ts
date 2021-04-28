import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, LOCALE_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppHpmsRoutingModule } from './app.hpms.routing';
import { AppComponent } from './app.component';
import { API_BASE_URL } from '@shared/services/base.service';
import { environment } from '@environments/environment';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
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

registerLocaleData(locale);

@NgModule({
  imports: [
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
    NgChatModule
  ],
  declarations: [AppComponent, PageNotFoundComponent, ScreenPermissionModalComponent],
  providers: [
    { provide: API_BASE_URL, useFactory: getRemoteServiceBaseUrl },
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
export function getRemoteServiceBaseUrl(): string {
  return environment.apiBaseUrl;
}
