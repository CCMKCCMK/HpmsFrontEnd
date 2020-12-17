import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { HpmsFooterComponent } from './hpms-footer/hpms.footer.component';
import { HpmsNavbarComponent } from './hpms-navbar/hpms.navbar.component';
import { ClarityModule } from '@clr/angular';
import { HpmsHeaderComponent } from './hpms-header/hpms-header.component';
const components = [HpmsFooterComponent, HpmsNavbarComponent, HpmsHeaderComponent];
@NgModule({
  imports: [CommonModule, RouterModule, ClarityModule],
  declarations: components,
  exports: components
})
export class AppLayoutModule {}
