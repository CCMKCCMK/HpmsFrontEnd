import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { HpmsFooterComponent } from './hpms-footer/hpms.footer.component';
import { HpmsNavbarComponent } from './hpms-navbar/hpms.navbar.component';
import { HpmsSidebarComponent } from './hpms-sidebar/hpms.sidebar.component';
import { ClarityModule } from '@clr/angular';
const components = [HpmsFooterComponent, HpmsNavbarComponent, HpmsSidebarComponent];
@NgModule({
  imports: [CommonModule, RouterModule, ClarityModule],
  declarations: components,
  exports: components
})
export class AppLayoutModule {}
