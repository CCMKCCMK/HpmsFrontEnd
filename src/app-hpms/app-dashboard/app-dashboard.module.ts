import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardWidgetComponent } from './dashboard-widget/dashboard-widget.component';
import { DashboardViewComponent } from './dashboard-view/dashboard-view.component';
import { DashboardService } from './services/dashboard.service';
import { AppDashboardRoutingModule } from './dashboard-routing.module';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { HpmsDashboardViewComponent } from './hpms-dashboard-view/hpms-dashboard-view.component';
import { AppChartModule } from '@shared/app-chart/app-chart.module';
const componentDec = [DashboardHomeComponent, DashboardWidgetComponent, HpmsDashboardViewComponent, DashboardViewComponent];
@NgModule({
  declarations: componentDec,
  exports: componentDec,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, AppDashboardRoutingModule, AppChartModule],
  providers: [DashboardService]
})
export class AppDashboardModule {}
