import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgChatModule } from 'ng-chat';
import { HpmsFooterComponent } from './hpms-footer/hpms.footer.component';
import { HpmsHeaderComponent } from './hpms-header/hpms-header.component';
import { AboutComponent } from './about/about.component';
import { DataValidatorComponent } from './data-validator/data-validator.component';
import { AppHpmsQrCodeModule } from '@shared/app-hpms-qr-code/app-hpms-qr-code.module';
import { AccountModule } from 'app-hpms/app-accounts/account.module';
import { HpmsNavbarComponent } from './hpms-navbar/hpms.navbar.component';
import { VerticalNavBarComponent } from './vertical-nav-bar/vertical-nav-bar.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLandingLayoutComponent } from './app-landing-layout/app-landing-layout.component';
import { AppHpmsLanguageModule } from 'app-hpms/app-hpms-language/app-hpms-language.module';
import { ScreenPermissionModalComponent } from './screen-permission-modal/screen-permission-modal.component';
import { FormsModule } from '@angular/forms';
import { AutoCompleteModule } from '@reusables/appautocomplete/autocomplete/auto-complete-module';
import { ClarityModule } from '@clr/angular';
import { LoaderModule } from '@shared/loader/loader.module';
import { AppMcpModule } from 'app-hpms/app-mcp/app-mcp.module';
const components = [
  HpmsFooterComponent,
  HpmsNavbarComponent,
  HpmsHeaderComponent,
  AboutComponent,
  VerticalNavBarComponent,
  DataValidatorComponent,
  AppLandingLayoutComponent,
  ScreenPermissionModalComponent
];
@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ClarityModule,
    NgChatModule,
    AppMcpModule,
    AppHpmsLanguageModule,
    CustomControlsModule,
    AutoCompleteModule,
    AppHpmsQrCodeModule,
    AccountModule,
    LoaderModule
  ],
  declarations: components,
  exports: components
})
export class AppLayoutModule {}
