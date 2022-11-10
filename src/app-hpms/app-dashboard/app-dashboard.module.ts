import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';
import { DashboardWidgetComponent } from './dashboard-widget/dashboard-widget.component';
import { DashboardViewComponent } from './dashboard-view/dashboard-view.component';
import { DashboardService } from './services/dashboard.service';
import { AppDashboardRoutingModule } from './dashboard-routing.module';
import { ClarityModule } from '@clr/angular';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home.component';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
const componentDec = [DashboardHomeComponent, DashboardWidgetComponent, DashboardViewComponent];
@NgModule({
  declarations: componentDec,
  exports: componentDec,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CustomControlsModule,
    AppLayoutModule,
    TranslateModule,
    AppJqUiWidgetsModule,
    AppDashboardRoutingModule
  ],
  providers: [DashboardService]
})
export class AppDashboardModule {}
