import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HpmsFooterComponent } from './hpms-footer/hpms.footer.component';
import { HpmsNavbarComponent } from './hpms-navbar/hpms.navbar.component';
import { ClarityModule } from '@clr/angular';
import { HpmsHeaderComponent } from './hpms-header/hpms-header.component';
import { AboutComponent } from './about/about.component';
import { DataValidatorComponent } from './data-validator/data-validator.component';
import { AppHpmsQrCodeModule } from '@shared/app-hpms-qr-code/app-hpms-qr-code.module';
import { AccountModule } from 'app-hpms/app-accounts/account.module';
import { TranslateModule } from '@ngx-translate/core';
const components = [HpmsFooterComponent, HpmsNavbarComponent, HpmsHeaderComponent, AboutComponent, DataValidatorComponent];
@NgModule({
  imports: [CommonModule, RouterModule, ClarityModule, AppHpmsQrCodeModule, AccountModule, TranslateModule],
  declarations: components,
  exports: components
})
export class AppLayoutModule {}
