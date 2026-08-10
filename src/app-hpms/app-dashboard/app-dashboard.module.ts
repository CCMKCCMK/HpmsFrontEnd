import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardWidgetComponent } from './dashboard-widget/dashboard-widget.component';
import { DashboardViewComponent } from './dashboard-view/dashboard-view.component';
import { DashboardService } from './services/dashboard.service';
import { AppDashboardRoutingModule } from './dashboard-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { HpmsDashboardViewComponent } from './hpms-dashboard-view/hpms-dashboard-view.component';
import { AppChartModule } from '@shared/app-chart/app-chart.module';
import { PurchaseOrderService } from 'app-hpms/app-purchase-order/purchase-order-list/services/purchase-order.service';
import { OpClinicDashboardComponent } from './op-clinic-dashboard/op-clinic-dashboard.component';

const componentDec = [DashboardWidgetComponent, HpmsDashboardViewComponent, DashboardViewComponent, OpClinicDashboardComponent];
@NgModule({
  declarations: componentDec,
  exports: componentDec,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, AppDashboardRoutingModule, AppChartModule],
  providers: [DashboardService, PurchaseOrderService]
})
export class AppDashboardModule { }
