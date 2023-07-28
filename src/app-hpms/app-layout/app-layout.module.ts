import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HpmsFooterComponent } from './hpms-footer/hpms.footer.component';
import { HpmsHeaderComponent } from './hpms-header/hpms-header.component';
import { AboutComponent } from './about/about.component';
import { DataValidatorComponent } from './data-validator/data-validator.component';
import { AppHpmsQrCodeModule } from '@shared/app-hpms-qr-code/app-hpms-qr-code.module';
import { AccountModule } from 'app-hpms/app-accounts/account.module';
import { HpmsNavbarComponent } from './hpms-navbar/hpms.navbar.component';
import { VerticalNavBarComponent } from './vertical-nav-bar/vertical-nav-bar.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
const components = [
  HpmsFooterComponent,
  HpmsNavbarComponent,
  HpmsHeaderComponent,
  AboutComponent,
  VerticalNavBarComponent,
  DataValidatorComponent
];
@NgModule({
  imports: [CommonModule, RouterModule, CustomControlsModule, AppHpmsQrCodeModule, AccountModule],
  declarations: components,
  exports: components
})
export class AppLayoutModule {}
