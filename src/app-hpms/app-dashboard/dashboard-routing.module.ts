import { RouterModule, Routes } from '@angular/router';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home.component';
import { NgModule } from '@angular/core';
import { HpmsDashboardViewComponent } from './hpms-dashboard-view/hpms-dashboard-view.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: DashboardHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboardHome',
        pathMatch: 'full'
      },
      { path: 'dashboardHome', component: HpmsDashboardViewComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppDashboardRoutingModule {}
